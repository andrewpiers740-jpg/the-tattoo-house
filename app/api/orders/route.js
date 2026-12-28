import { NextResponse } from 'next/server';
import { saveOrder } from '@/lib/orderStore';
import { sendEmail } from '@/lib/mailer';
import { orderConfirmationEmail } from '@/utils/emailTemplates';
import { SITE } from '@/src/config/site';

export async function POST(req) {
  try {
    const data = await req.json();
    const { name, email, phone, address, items, shippingFee, shippingMethod, paymentMethod, channel } = data;

    if (!email || !items || items.length === 0) {
      return NextResponse.json({ error: 'Missing required order fields (email, items)' }, { status: 400 });
    }

    const subtotal = items.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    const ship = shippingFee !== undefined ? shippingFee : (subtotal >= SITE.freeShippingThreshold ? 0 : SITE.flatShippingFee);
    const total = subtotal + ship;

    const orderData = {
      name: name || 'Valued Customer',
      email,
      phone: phone || '',
      address: address || '',
      items,
      subtotal,
      shippingFee: ship,
      shippingMethod: shippingMethod || 'Standard AU Post',
      total,
      totalFormatted: `$${total.toFixed(2)}`,
      paymentMethod: paymentMethod || 'Bank Transfer',
      channel: channel || 'email'
    };

    const saved = await saveOrder(orderData);

    // Unconditional customer confirmation email
    const html = orderConfirmationEmail(saved);
    await sendEmail({
      to: saved.email,
      subject: `Order Confirmation #${saved.id} - ${SITE.name}`,
      html
    });

    // Also notify shop owner
    const ownerEmail = process.env.ORDER_EMAIL || SITE.email;
    await sendEmail({
      to: ownerEmail,
      subject: `New Order Received #${saved.id} (${saved.totalFormatted})`,
      html: `<p>New order #${saved.id} placed by ${saved.name} (${saved.email}, ${saved.phone}). Total: ${saved.totalFormatted}. Payment method: ${saved.paymentMethod}.</p>`
    });

    return NextResponse.json({ success: true, order: saved });
  } catch (error) {
    console.error("API Error saving order:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
