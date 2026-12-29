import { SITE } from '@/src/config/site';

export function lightEmailShell({ title, subtitle, content }) {
  const primaryColor = SITE.reply.brand.primary;
  const headerDark = SITE.reply.brand.headerDark;

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="color-scheme" content="light">
  <style>
    body { background-color: #f4f4f5; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; margin: 0; padding: 0; color: #18181b; }
    .wrapper { max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; margin-top: 20px; margin-bottom: 20px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
    .header { background-color: ${headerDark}; color: #ffffff; padding: 30px; text-align: center; border-bottom: 4px solid ${primaryColor}; }
    .header h1 { margin: 0; font-size: 24px; font-weight: 700; letter-spacing: 0.5px; }
    .header p { margin: 8px 0 0; font-size: 14px; color: #a1a1aa; }
    .body { padding: 30px; }
    .footer { background-color: #f1f1f3; padding: 20px; text-align: center; font-size: 12px; color: #71717a; border-top: 1px solid #e4e4e7; }
    .button { display: inline-block; background-color: ${primaryColor}; color: #000000; font-weight: 600; text-decoration: none; padding: 12px 24px; border-radius: 6px; margin-top: 20px; }
    .table { width: 100%; border-collapse: collapse; margin-top: 15px; }
    .table th { background-color: #f4f4f5; text-align: left; padding: 10px; font-size: 12px; color: #52525b; border-bottom: 1px solid #e4e4e7; }
    .table td { padding: 10px; font-size: 14px; border-bottom: 1px solid #e4e4e7; color: #27272a; }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="header">
      <h1>${SITE.name}</h1>
      <p>${title}</p>
    </div>
    <div class="body">
      ${content}
    </div>
    <div class="footer">
      <p>&copy; ${new Date().getFullYear()} ${SITE.name} &bull; ${SITE.address}</p>
      <p>${SITE.reply.dispatchLogisticsLine} &bull; <a href="mailto:${SITE.email}" style="color: #52525b;">${SITE.email}</a></p>
    </div>
  </div>
</body>
</html>
  `;
}

export function orderConfirmationEmail(order) {
  const itemsHtml = order.items.map(i => `
    <tr>
      <td>${i.name} (x${i.quantity})</td>
      <td style="text-align: right;">$${(i.price * i.quantity).toFixed(2)}</td>
    </tr>
  `).join('');

  const content = `
    <h2 style="color: #18181b; margin-top: 0;">Order Received! (${order.id})</h2>
    <p>Hi ${order.name},</p>
    <p>Thank you for shopping with <strong>${SITE.name}</strong>. We have successfully received your order and are getting it ready for dispatch from Bundaberg.</p>
    
    <h3 style="margin-top: 20px; font-size: 16px; border-bottom: 2px solid #e4e4e7; padding-bottom: 6px;">Order Summary</h3>
    <table class="table">
      <thead>
        <tr>
          <th>Item</th>
          <th style="text-align: right;">Amount</th>
        </tr>
      </thead>
      <tbody>
        ${itemsHtml}
        <tr>
          <td><strong>Shipping (${order.shippingMethod || 'Standard'})</strong></td>
          <td style="text-align: right;"><strong>$${(order.shippingFee || 0).toFixed(2)}</strong></td>
        </tr>
        <tr>
          <td><strong>Total</strong></td>
          <td style="text-align: right;"><strong>$${(order.total || 0).toFixed(2)} AUD</strong></td>
        </tr>
      </tbody>
    </table>

    <p style="margin-top: 25px;">To view your secure payment instructions, click below:</p>
    <a href="${process.env.APP_URL || 'https://thetattoohouse.com'}/order/payment-details/?order=${order.id}" class="button">View Payment Details & Reference</a>

    <p style="margin-top: 30px; font-size: 13px; color: #52525b;">If you have any questions, reply to this email or message us on WhatsApp at <strong>${SITE.phone}</strong>.</p>
  `;

  return lightEmailShell({ title: `Order Confirmation #${order.id}`, content });
}

export function paymentDetailsEmail(order, paymentBlob) {
  const content = `
    <h2 style="color: #18181b; margin-top: 0;">Payment Instructions for Order ${order.id}</h2>
    <p>Hi ${order.name},</p>
    <p>Here are your secure payment details for order <strong>${order.id}</strong> (Total: <strong>$${(order.total || 0).toFixed(2)} AUD</strong>):</p>
    
    <div style="background-color: #fafafa; border: 1px solid #e4e4e7; border-radius: 6px; padding: 20px; margin: 20px 0; font-family: monospace; white-space: pre-wrap; font-size: 14px;">
${paymentBlob}
    </div>

    <p>Once paid, please upload your receipt screenshot on our portal:</p>
    <a href="${process.env.APP_URL || 'https://thetattoohouse.com'}/order/confirm-payment/?order=${order.id}" class="button">Confirm Payment Receipt</a>
  `;

  return lightEmailShell({ title: `Payment Details for ${order.id}`, content });
}

export function enquiryReplyEmail(enquiry, replyText) {
  const content = `
    <h2 style="color: #18181b; margin-top: 0;">Response to your Enquiry (${enquiry.id})</h2>
    <p>Hi ${enquiry.name},</p>
    <p>Thank you for reaching out to ${SITE.name}. Here is our response regarding your message:</p>
    
    <blockquote style="border-left: 4px solid #D4AF37; margin: 20px 0; padding: 10px 20px; background-color: #fafafa; font-style: italic;">
      "${enquiry.message}"
    </blockquote>

    <div style="background-color: #f4f4f5; padding: 20px; border-radius: 6px; margin: 20px 0; font-size: 15px; line-height: 1.6;">
      ${replyText.replace(/\n/g, '<br>')}
    </div>

    <p style="margin-top: 30px;">Best regards,<br><strong>${SITE.name} Team</strong></p>
  `;

  return lightEmailShell({ title: `Enquiry Reply ${enquiry.id}`, content });
}
