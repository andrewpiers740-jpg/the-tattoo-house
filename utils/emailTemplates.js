import { SITE } from '@/src/config/site';
import { money, parsePaymentDetail } from '@/lib/order';
import { escapeHtml } from '@/lib/uploads';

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

const siteUrl = () => (process.env.APP_URL || `https://${SITE.domain}`).replace(/\/$/, '');

export function bookingConfirmationEmail(booking) {
  const isVoucher = Boolean(booking.voucherAmount);
  const rows = (isVoucher
    ? [['Gift voucher', `$${booking.voucherAmount} AUD`]]
    : [
        ['Service', booking.service],
        ['Preferred date', booking.preferredDate],
        ['Session time', booking.timeSlot],
        ['Location', booking.mobileLocation],
        ['Artist', booking.artist],
        ['Placement', booking.placement]
      ]
  )
    .filter(([, value]) => value)
    .map(([label, value]) => `<tr><th>${label}</th><td>${escapeHtml(value)}</td></tr>`)
    .join('');

  const content = `
    <h2 style="color: #18181b; margin-top: 0;">We have your request (#${escapeHtml(booking.id)})</h2>
    <p>Hi ${escapeHtml(booking.name)},</p>
    <p>Thanks for contacting <strong>${SITE.name}</strong>. This is a request only: ${isVoucher ? 'your voucher is not issued' : 'your appointment is not confirmed'} until we have reviewed it and received payment.</p>
    <table class="table"><tbody>${rows}</tbody></table>
    <p style="margin-top: 20px;">We review requests within 24–48 hours and will email you payment details${isVoucher ? '' : ` for your $${SITE.bookingDeposit} AUD booking deposit`}. Please wait for that email before paying.</p>
    <p style="margin-top: 20px; font-size: 13px; color: #52525b;">Questions? Reply to this email or message us on WhatsApp at <strong>${SITE.phone}</strong>.</p>
  `;

  return lightEmailShell({ title: `Request Received #${escapeHtml(booking.id)}`, content });
}

export function paymentDetailsEmail(payment) {
  const fieldsHtml = parsePaymentDetail(payment.details)
    .map(({ label, value }) => `<tr><th>${escapeHtml(label)}</th><td style="font-family: monospace; word-break: break-all;">${escapeHtml(value)}</td></tr>`)
    .join('');
  const content = `
    <h2 style="color: #18181b; margin-top: 0;">Payment details for booking #${escapeHtml(payment.bookingId)}</h2>
    <p>Hi ${escapeHtml(payment.name)},</p>
    <p>Amount due: <strong>${money(payment.amount)} AUD</strong></p>
    <table class="table"><tbody>${fieldsHtml}</tbody></table>
    <p style="margin-top: 25px;">Use the page below to copy each detail and upload your receipt once paid:</p>
    <a href="${siteUrl()}/order/payment-details/?token=${payment.token}" class="button">View Payment Details</a>
  `;

  return lightEmailShell({ title: `Payment Details #${escapeHtml(payment.bookingId)}`, content });
}

export function paymentReceiptEmail({ payment, name, transactionRef }) {
  const content = `
    <h2 style="color: #18181b; margin-top: 0;">Payment receipt for booking #${escapeHtml(payment.bookingId)}</h2>
    <table class="table"><tbody>
      <tr><th>Client</th><td>${escapeHtml(payment.name)} (${escapeHtml(payment.email)})</td></tr>
      <tr><th>Name on receipt form</th><td>${escapeHtml(name)}</td></tr>
      <tr><th>Transaction reference</th><td>${escapeHtml(transactionRef)}</td></tr>
      <tr><th>Amount requested</th><td>${money(payment.amount)} AUD</td></tr>
    </tbody></table>
    <p style="margin-top: 20px;">The receipt is attached. Check the funds have arrived before confirming the booking.</p>
  `;

  return lightEmailShell({ title: `Payment Receipt #${escapeHtml(payment.bookingId)}`, content });
}

export function enquiryReplyEmail(enquiry, replyText) {
  const content = `
    <h2 style="color: #18181b; margin-top: 0;">Response to your Enquiry (${enquiry.id})</h2>
    <p>Hi ${escapeHtml(enquiry.name)},</p>
    <p>Thank you for reaching out to ${SITE.name}. Here is our response regarding your message:</p>
    
    <blockquote style="border-left: 4px solid #D4AF37; margin: 20px 0; padding: 10px 20px; background-color: #fafafa; font-style: italic;">
      "${escapeHtml(enquiry.message)}"
    </blockquote>

    <div style="background-color: #f4f4f5; padding: 20px; border-radius: 6px; margin: 20px 0; font-size: 15px; line-height: 1.6;">
      ${escapeHtml(replyText).replace(/\n/g, '<br>')}
    </div>

    <p style="margin-top: 30px;">Best regards,<br><strong>${SITE.name} Team</strong></p>
  `;

  return lightEmailShell({ title: `Enquiry Reply ${enquiry.id}`, content });
}
