import { NextResponse } from 'next/server';
import { getPaymentRequest, markReceiptReceived } from '@/lib/paymentStore';
import { sendEmail } from '@/lib/mailer';
import { DOCUMENT_TYPES, isUploadedFile, readUpload } from '@/lib/uploads';
import { paymentReceiptEmail } from '@/utils/emailTemplates';
import { SITE } from '@/src/config/site';

export async function POST(req) {
  try {
    const formData = await req.formData();
    const payment = await getPaymentRequest(formData.get('token'));
    if (!payment) {
      return NextResponse.json({ error: 'This payment link is invalid or has expired.' }, { status: 404 });
    }

    const name = String(formData.get('name') || '').trim().slice(0, 120);
    const transactionRef = String(formData.get('transactionRef') || '').trim().slice(0, 120);
    const file = formData.get('receipt');
    if (!name || !transactionRef || !isUploadedFile(file)) {
      return NextResponse.json({ error: 'Please provide your name, transaction reference, and receipt.' }, { status: 400 });
    }

    const { attachment, error } = await readUpload(file, {
      label: 'Receipt',
      allowed: DOCUMENT_TYPES,
      fallbackName: 'receipt'
    });
    if (error) return NextResponse.json({ error }, { status: 400 });

    const result = await sendEmail({
      to: process.env.ORDER_EMAIL || process.env.CONTACT_EMAIL || SITE.email,
      replyTo: payment.email,
      subject: `[${SITE.name}] Payment receipt for booking ${payment.bookingId}`,
      html: paymentReceiptEmail({ payment, name, transactionRef }),
      attachments: [attachment]
    });
    if (!result.sent) {
      return NextResponse.json(
        { error: `Your receipt could not be delivered. Please send it on WhatsApp to ${SITE.phone}.` },
        { status: 503 }
      );
    }

    // The studio already has the receipt, so a storage hiccup must not make the client resend it.
    await markReceiptReceived(payment).catch((err) => console.error('Receipt status not saved:', err));
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('API Error in /api/order/confirm-payment:', error);
    return NextResponse.json({ error: 'Unable to submit your receipt right now. Please try again.' }, { status: 500 });
  }
}
