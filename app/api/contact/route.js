import { NextResponse } from 'next/server';
import { saveEnquiry } from '@/lib/enquiryStore';
import { sendEmail } from '@/lib/mailer';
import { SITE } from '@/src/config/site';

export async function POST(req) {
  try {
    const data = await req.json();
    const { name, email, phone, subject, message } = data;

    if (!email || !name) {
      return NextResponse.json({ error: 'Missing required name or email' }, { status: 400 });
    }

    const enquiryData = {
      name,
      email,
      phone: phone || '',
      type: 'contact',
      subject: subject || 'General Enquiry',
      service: subject || 'General Enquiry',
      message: message || '',
      date: new Date().toISOString()
    };

    const saved = await saveEnquiry(enquiryData);

    const destinationEmail = process.env.CONTACT_EMAIL || SITE.email;
    await sendEmail({
      to: destinationEmail,
      replyTo: email,
      subject: `[The Tattoo House] New Contact Enquiry: ${subject || 'General'} from ${name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
          <h2 style="color: #0B0C10; border-bottom: 2px solid #F5C542; padding-bottom: 8px;">New Studio Enquiry #${saved.id}</h2>
          <p><strong>Full Name:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
          <p><strong>Subject / Topic:</strong> ${subject || 'General Enquiry'}</p>
          <div style="background: #f9f9f9; padding: 15px; border-radius: 6px; margin-top: 15px;">
            <p style="margin: 0; font-weight: bold; color: #555;">Message:</p>
            <p style="margin-top: 8px; white-space: pre-wrap; color: #111;">${message || '(No message content)'}</p>
          </div>
          <p style="margin-top: 20px; font-size: 12px; color: #888;">
            Sent from the Contact Us form at thetattoohouse.com. View in the <a href="https://thetattoohouse.com/admin/enquiries/">Admin Reply Portal</a>.
          </p>
        </div>
      `
    });

    return NextResponse.json({ success: true, enquiry: saved });
  } catch (error) {
    console.error("API Error in /api/contact:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
