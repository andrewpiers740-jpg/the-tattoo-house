import { NextResponse } from 'next/server';
import { getEnquiryById, updateEnquiryStatus } from '@/lib/enquiryStore';
import { savePaymentRequest } from '@/lib/paymentStore';
import { requireAdmin } from '@/lib/adminAuth';
import { sendEmail } from '@/lib/mailer';
import { paymentDetailsEmail } from '@/utils/emailTemplates';

export async function POST(req) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  try {
    const { bookingId, amount: rawAmount, paymentBlob } = await req.json();
    const amount = Number(rawAmount);
    const details = String(paymentBlob || '').trim().slice(0, 2000);
    if (!details || !Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json({ error: 'Enter the payment details and an amount above $0.' }, { status: 400 });
    }

    const booking = await getEnquiryById(bookingId);
    if (!booking) {
      return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    }

    const payment = await savePaymentRequest({
      bookingId: booking.id,
      name: booking.name,
      email: booking.email,
      amount,
      details
    });

    const result = await sendEmail({
      to: booking.email,
      subject: `Payment details for your booking #${booking.id} - The Tattoo House`,
      html: paymentDetailsEmail(payment)
    });
    if (!result.sent) {
      return NextResponse.json({ error: 'The payment email was not sent. Check the SMTP settings.' }, { status: 503 });
    }

    await updateEnquiryStatus(booking.id, 'payment-sent');
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('API Error in /api/admin/send-payment-email:', error);
    return NextResponse.json({ error: 'Unable to send the payment email.' }, { status: 500 });
  }
}
