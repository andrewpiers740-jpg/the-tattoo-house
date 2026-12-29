import nodemailer from 'nodemailer';
import { SITE } from '@/src/config/site';

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;

  const host = process.env.SMTP_HOST;
  const port = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 587;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (host && user && pass) {
    transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass }
    });
  }
  return transporter;
}

export async function sendEmail({ to, subject, html, replyTo, attachments }) {
  const transport = getTransporter();
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || SITE.email;

  const safeAttachments = Array.isArray(attachments) && attachments.length > 0 ? attachments : undefined;

  if (!transport) {
    console.warn('SMTP not configured. Email not sent, simulation logged:', {
      to,
      subject,
      attachments: safeAttachments?.map(a => ({
        filename: a.filename,
        contentType: a.contentType,
        size: Buffer.isBuffer(a.content) ? a.content.length : undefined
      }))
    });
    return { sent: false, simulated: true };
  }

  try {
    const info = await transport.sendMail({
      from: `"The Tattoo House" <${from}>`,
      to,
      subject,
      html,
      replyTo: replyTo || from,
      ...(safeAttachments ? { attachments: safeAttachments } : {})
    });
    return { sent: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending email via SMTP:', error);
    return { sent: false, error: error.message };
  }
}
