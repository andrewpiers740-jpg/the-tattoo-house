import { NextResponse } from 'next/server';
import path from 'node:path';
import { saveEnquiry } from '@/lib/enquiryStore';
import { sendEmail } from '@/lib/mailer';
import { SITE } from '@/src/config/site';
import { lightEmailShell } from '@/utils/emailTemplates';

const MAX_ID_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_ID_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf'
]);

const MIME_EXTENSIONS = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'application/pdf': '.pdf'
};

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeFileName(rawName, contentType) {
  const base = path.basename(String(rawName || 'photo-id'));
  const cleaned = base
    .replace(/[\r\n\0<>:"/\\|?*]+/g, '')
    .replace(/\s+/g, '-')
    .replace(/[^a-zA-Z0-9._-]/g, '')
    .slice(0, 80);

  if (!cleaned || cleaned === '.' || cleaned === '..') {
    return `photo-id${MIME_EXTENSIONS[contentType] || ''}`;
  }
  const hasExt = /\.[a-zA-Z0-9]{2,5}$/.test(cleaned);
  return hasExt ? cleaned : `${cleaned}${MIME_EXTENSIONS[contentType] || ''}`;
}

function detectMagicMimeType(buffer) {
  if (!buffer || buffer.length < 12) return null;

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return 'image/jpeg';
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return 'image/png';
  }
  // WebP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'image/webp';
  }
  // PDF: %PDF-
  if (buffer.subarray(0, 5).toString('ascii') === '%PDF-') {
    return 'application/pdf';
  }

  return null;
}

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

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

    if (contentTypeHeader.includes('multipart/form-data')) {
      const formData = await req.formData();
      for (const [key, value] of formData.entries()) {
        if (key === 'idDocument') {
          if (value && typeof value === 'object' && typeof value.arrayBuffer === 'function' && value.size > 0) {
            uploadedIdFile = value;
          }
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
    const type = ['contact', 'booking', 'wholesale'].includes(rawType) ? rawType : 'contact';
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

    // Optional Age Verification Photo ID validation (never required)
    let idAttachment = null;
    let idVerification = {
      provided: false,
      verificationMode: 'in-person'
    };

    if (uploadedIdFile) {
      if (uploadedIdFile.size > MAX_ID_FILE_SIZE) {
        return NextResponse.json(
          { error: 'Photo ID file must be 5MB or smaller.' },
          { status: 400 }
        );
      }

      const rawDeclaredType = String(uploadedIdFile.type || '').toLowerCase();
      const declaredType = rawDeclaredType === 'image/jpg' ? 'image/jpeg' : rawDeclaredType;
      if (declaredType && !ALLOWED_ID_TYPES.has(declaredType)) {
        return NextResponse.json(
          { error: 'Photo ID must be a JPEG, PNG, WebP image, or PDF document.' },
          { status: 400 }
        );
      }

      const arrayBuffer = await uploadedIdFile.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const detectedType = detectMagicMimeType(buffer);

      if (!detectedType || !ALLOWED_ID_TYPES.has(detectedType)) {
        return NextResponse.json(
          { error: 'Unsupported or unreadable file. Please upload a valid JPEG, PNG, WebP, or PDF file.' },
          { status: 400 }
        );
      }

      const safeName = sanitizeFileName(uploadedIdFile.name, detectedType);
      idAttachment = {
        filename: safeName,
        content: buffer,
        contentType: detectedType
      };

      // Store safe metadata only — raw government ID bytes are never persisted in the store
      idVerification = {
        provided: true,
        fileName: safeName,
        fileType: detectedType,
        fileSize: buffer.length,
        fileSizeLabel: formatFileSize(buffer.length),
        uploadedAt: new Date().toISOString(),
        verificationMode: 'attached-via-email'
      };
    }

    const enquiryData = {
      name,
      email,
      phone,
      type,
      subject: isBooking ? `Booking Request — ${service}` : subject,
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
            idVerification
          }
        : {})
    };

    const saved = await saveEnquiry(enquiryData);

    const destinationEmail = process.env.CONTACT_EMAIL || SITE.email;
    const emailSubject = isBooking
      ? `[${SITE.name}] New Booking Request: ${service} from ${name}${idAttachment ? ' [ID Attached]' : ''}`
      : `[${SITE.name}] New Contact Enquiry: ${subject || 'General'} from ${name}`;

    const rows = [
      ['Full Name', escapeHtml(name)],
      ['Email', `<a href="mailto:${escapeHtml(email)}" style="color: #18181b;">${escapeHtml(email)}</a>`],
      ['Phone', escapeHtml(phone || 'Not provided')]
    ];

    if (isBooking) {
      rows.push(
        ['Session Format', sessionFormat === 'mobile' ? `Mobile Visit (${escapeHtml(mobileLocation || 'Location TBC')})` : 'Bundaberg Studio'],
        ['Preferred Date', escapeHtml(bookingDate || 'Not specified')],
        ['Session Time', escapeHtml(timeSlot || 'Not specified')],
        ['Style / Service', escapeHtml(service)],
        ['Preferred Artist', escapeHtml(artist || 'No Preference')],
        ['Placement', escapeHtml(placement || 'Not specified')],
        ['Estimated Size', escapeHtml(size || 'Not specified')]
      );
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
      attachments: idAttachment ? [idAttachment] : undefined
    });

    if (isBooking && idVerification.provided) {
      idVerification.deliveredByEmail = Boolean(emailResult?.sent);
      idVerification.emailSimulated = Boolean(emailResult?.simulated);
    }

    return NextResponse.json({
      success: true,
      enquiry: {
        ...saved,
        ...(isBooking ? { idVerification } : {})
      },
      emailSent: Boolean(emailResult?.sent)
    });
  } catch (error) {
    console.error('API Error in /api/contact:', error);
    return NextResponse.json({ error: 'Unable to process your request right now. Please try again.' }, { status: 500 });
  }
}
