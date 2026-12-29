import { NextResponse } from 'next/server';
import { saveEnquiry } from '@/lib/enquiryStore';
import { isStoreDurable } from '@/lib/redis';
import { sendEmail } from '@/lib/mailer';
import { DOCUMENT_TYPES, IMAGE_TYPES, escapeHtml, formatFileSize, isUploadedFile, readUpload } from '@/lib/uploads';
import { SITE, GIFT_VOUCHER_AMOUNTS } from '@/src/config/site';
import { bookingConfirmationEmail, lightEmailShell } from '@/utils/emailTemplates';

const MAX_REFERENCE_FILES = 3;

function sanitizeUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

export async function POST(req) {
  try {
    const contentTypeHeader = req.headers.get('content-type') || '';
    let fields = {};
    let uploadedIdFile = null;
    const uploadedReferences = [];

    if (contentTypeHeader.includes('multipart/form-data')) {
      const formData = await req.formData();
      for (const [key, value] of formData.entries()) {
        if (key === 'idDocument') {
          if (isUploadedFile(value)) uploadedIdFile = value;
        } else if (key === 'referenceFiles') {
          if (isUploadedFile(value)) uploadedReferences.push(value);
        } else if (typeof value === 'string') {
          fields[key] = value;
        }
      }
    } else {
      fields = await req.json();
    }

    const name = String(fields.name || '').trim().slice(0, 120);
    const email = String(fields.email || '').trim().slice(0, 160);
    const phone = String(fields.phone || '').trim().slice(0, 40);
    const rawType = String(fields.type || 'contact').trim().toLowerCase();
    const type = rawType === 'booking' ? 'booking' : 'contact';
    const subject = String(fields.subject || fields.service || 'General Enquiry').trim().slice(0, 160);
    const message = String(fields.message || '').trim().slice(0, 4000);

    if (!name || !email) {
      return NextResponse.json({ error: 'Please provide both your full name and email address.' }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 });
    }

    // Optional booking fields
    const isBooking = type === 'booking';
    const sessionFormat = fields.sessionFormat === 'mobile' ? 'mobile' : 'studio';
    const mobileLocation = String(fields.mobileLocation || '').trim().slice(0, 160);
    const bookingDate = String(fields.date || '').trim().slice(0, 32);
    const timeSlot = String(fields.timeSlot || '').trim().slice(0, 100);
    const service = String(fields.service || subject || 'General Enquiry').trim().slice(0, 120);
    const artist = String(fields.artist || '').trim().slice(0, 100);
    const placement = String(fields.placement || '').trim().slice(0, 120);
    const size = String(fields.size || '').trim().slice(0, 100);
    const referenceUrl = sanitizeUrl(fields.referenceUrl);
    const voucherAmount = GIFT_VOUCHER_AMOUNTS.find((amount) => String(amount) === fields.voucher) || null;

    if (uploadedReferences.length > MAX_REFERENCE_FILES) {
      return NextResponse.json({ error: `Please attach no more than ${MAX_REFERENCE_FILES} reference images.` }, { status: 400 });
    }
    const referenceAttachments = [];
    for (const file of uploadedReferences) {
      const { attachment, error } = await readUpload(file, {
        label: 'Reference image',
        allowed: IMAGE_TYPES,
        fallbackName: 'reference'
      });
      if (error) return NextResponse.json({ error }, { status: 400 });
      referenceAttachments.push(attachment);
    }

    // Optional Age Verification Photo ID validation (never required)
    let idAttachment = null;
    let idVerification = {
      provided: false,
      verificationMode: 'in-person'
    };

    if (uploadedIdFile) {
      const { attachment, error } = await readUpload(uploadedIdFile, {
        label: 'Photo ID',
        allowed: DOCUMENT_TYPES,
        fallbackName: 'photo-id'
      });
      if (error) return NextResponse.json({ error }, { status: 400 });
      idAttachment = { ...attachment, filename: `ID-${attachment.filename}` };

      // Store safe metadata only — raw government ID bytes are never persisted in the store
      idVerification = {
        provided: true,
        fileName: idAttachment.filename,
        fileType: idAttachment.contentType,
        fileSize: idAttachment.content.length,
        fileSizeLabel: formatFileSize(idAttachment.content.length),
        uploadedAt: new Date().toISOString(),
        verificationMode: 'attached-via-email'
      };
    }

    const enquiryData = {
      name,
      email,
      phone,
      type,
      subject: voucherAmount ? `Gift Voucher Request — $${voucherAmount} AUD` : isBooking ? `Booking Request — ${service}` : subject,
      service,
      message,
      date: new Date().toISOString(),
      ...(isBooking
        ? {
            sessionFormat,
            mobileLocation: sessionFormat === 'mobile' ? mobileLocation : 'Bundaberg Studio',
            preferredDate: bookingDate,
            timeSlot,
            artist: artist || 'No Preference',
            placement,
            size,
            referenceUrl,
            referenceFileNames: referenceAttachments.map((file) => file.filename),
            voucherAmount,
            idVerification
          }
        : {})
    };

    const saved = await saveEnquiry(enquiryData);

    const destinationEmail = process.env.CONTACT_EMAIL || SITE.email;
    const emailSubject = voucherAmount
      ? `[${SITE.name}] Gift Voucher Request: $${voucherAmount} AUD from ${name}`
      : isBooking
      ? `[${SITE.name}] New Booking Request: ${service} from ${name}${idAttachment ? ' [ID Attached]' : ''}`
      : `[${SITE.name}] New Contact Enquiry: ${subject || 'General'} from ${name}`;

    const rows = [
      ['Full Name', escapeHtml(name)],
      ['Email', `<a href="mailto:${escapeHtml(email)}" style="color: #18181b;">${escapeHtml(email)}</a>`],
      ['Phone', escapeHtml(phone || 'Not provided')]
    ];

    if (voucherAmount) {
      rows.push(['Gift Voucher', `$${voucherAmount} AUD`]);
    } else if (isBooking) {
      rows.push(
        ['Session Format', sessionFormat === 'mobile' ? `Mobile Visit (${escapeHtml(mobileLocation || 'Location TBC')})` : 'Bundaberg Studio'],
        ['Preferred Date', escapeHtml(bookingDate || 'Not specified')],
        ['Session Time', escapeHtml(timeSlot || 'Not specified')],
        ['Style / Service', escapeHtml(service)],
        ['Preferred Artist', escapeHtml(artist || 'No Preference')],
        ['Placement', escapeHtml(placement || 'Not specified')],
        ['Estimated Size', escapeHtml(size || 'Not specified')]
      );
      if (referenceAttachments.length > 0) {
        rows.push(['Reference Images', `${referenceAttachments.length} attached`]);
      }
      if (referenceUrl) {
        rows.push([
          'Reference URL',
          `<a href="${escapeHtml(referenceUrl)}" style="color: #8a6208; word-break: break-all;">${escapeHtml(referenceUrl)}</a>`
        ]);
      }
      rows.push([
        'Age Verification ID',
        idVerification.provided
          ? `Attached (${escapeHtml(idVerification.fileName)}, ${escapeHtml(idVerification.fileSizeLabel)}) — for 18+ verification only`
          : 'Not uploaded — verify 18+ photo ID in person on the day'
      ]);
    } else {
      rows.push(['Subject / Topic', escapeHtml(subject || 'General Enquiry')]);
    }

    const tableRowsHtml = rows
      .map(
        ([label, valueHtml]) => `
          <tr>
            <th style="width: 36%; background-color: #f4f4f5; text-align: left; padding: 10px; font-size: 12px; color: #52525b; border-bottom: 1px solid #e4e4e7;">${label}</th>
            <td style="padding: 10px; font-size: 14px; border-bottom: 1px solid #e4e4e7; color: #27272a;">${valueHtml}</td>
          </tr>
        `
      )
      .join('');

    const adminUrl = `${(process.env.APP_URL || `https://${SITE.domain}`).replace(/\/$/, '')}/admin/`;

    const emailBody = `
      <h2 style="color: #18181b; margin-top: 0;">${isBooking ? 'New Booking Request' : 'New Studio Enquiry'} #${escapeHtml(saved.id)}</h2>
      <table class="table">
        <tbody>
          ${tableRowsHtml}
        </tbody>
      </table>
      <div style="background: #f9fafb; border: 1px solid #e4e4e7; padding: 16px; border-radius: 6px; margin-top: 18px;">
        <p style="margin: 0 0 8px; font-weight: 700; font-size: 12px; color: #52525b; text-transform: uppercase;">${isBooking ? 'Concept & Notes' : 'Message'}</p>
        <p style="margin: 0; white-space: pre-wrap; color: #18181b; font-size: 14px; line-height: 1.6;">${escapeHtml(message || '(No message content)')}</p>
      </div>
      ${
        idVerification.provided
          ? `<p style="margin-top: 16px; padding: 12px; background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 6px; font-size: 12px; color: #065f46;"><strong>Privacy Notice:</strong> The attached photo ID is transmitted solely for Queensland 18+ age verification. Raw ID files are not stored in the website database.</p>`
          : ''
      }
      <p style="margin-top: 20px; font-size: 12px; color: #71717a;">
        Submitted via ${escapeHtml(SITE.domain)}. Manage this entry in the <a href="${escapeHtml(adminUrl)}" style="color: #8a6208;">Admin Reply Portal</a>.
      </p>
    `;

    const emailResult = await sendEmail({
      to: destinationEmail,
      replyTo: email,
      subject: emailSubject,
      html: lightEmailShell({
        title: isBooking ? `Booking Request #${saved.id}` : `Studio Enquiry #${saved.id}`,
        content: emailBody
      }),
      attachments: [...(idAttachment ? [idAttachment] : []), ...referenceAttachments]
    });

    // If the studio can't see the request by email or in the portal, it has not been received.
    if (!emailResult.sent && !isStoreDurable()) {
      return NextResponse.json(
        { error: `Your request could not be delivered. Please message us on WhatsApp or call ${SITE.phone}.` },
        { status: 503 }
      );
    }

    const confirmation = isBooking
      ? await sendEmail({
          to: email,
          subject: `We have your request #${saved.id} - ${SITE.name}`,
          html: bookingConfirmationEmail(saved)
        })
      : { sent: false };

    return NextResponse.json({
      success: true,
      enquiry: {
        ...saved,
        ...(isBooking ? { idVerification } : {})
      },
      emailSent: emailResult.sent,
      confirmationSent: confirmation.sent,
      attachmentsLost: !emailResult.sent && Boolean(idAttachment || referenceAttachments.length)
    });
  } catch (error) {
    console.error('API Error in /api/contact:', error);
    return NextResponse.json({ error: 'Unable to process your request right now. Please try again.' }, { status: 500 });
  }
}
