import { NextResponse } from 'next/server';
import { getPaymentRequest } from '@/lib/paymentStore';
import { parsePaymentDetail } from '@/lib/order';

export const dynamic = 'force-dynamic';

export async function GET(req) {
  try {
    const payment = await getPaymentRequest(req.nextUrl.searchParams.get('token'));
    if (!payment) {
      return NextResponse.json({ error: 'This payment link is invalid or has expired.' }, { status: 404 });
    }
    return NextResponse.json(
      {
        reference: payment.bookingId,
        amount: payment.amount,
        status: payment.status,
        fields: parsePaymentDetail(payment.details)
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    console.error('API Error in /api/order/payment-details:', error);
    return NextResponse.json({ error: 'Unable to load payment details right now.' }, { status: 500 });
  }
}
