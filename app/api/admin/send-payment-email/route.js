import { NextResponse } from 'next/server';
import { getOrderById } from '@/lib/orderStore';
import { checkAdminPasscode } from '@/lib/adminAuth';
import { sendEmail } from '@/lib/mailer';
import { paymentDetailsEmail } from '@/utils/emailTemplates';

export async function POST(req) {
  if (!checkAdminPasscode(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const { orderId, paymentBlob } = await req.json();
    const order = await getOrderById(orderId);
    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    const html = paymentDetailsEmail(order, paymentBlob);
    const result = await sendEmail({
      to: order.email,
      subject: `Payment Instructions for Order #${order.id}`,
      html
    });

    return NextResponse.json({ success: true, result });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
