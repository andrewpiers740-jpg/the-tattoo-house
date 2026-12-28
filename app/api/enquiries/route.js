import { NextResponse } from 'next/server';
import { saveEnquiry } from '@/lib/enquiryStore';
import { sendEmail } from '@/lib/mailer';
import { SITE } from '@/src/config/site';

export async function POST(req) {
  try {
    const data = await req.json();
    const { name, email, phone, type, message, artist, service, placement, size, budget, referenceImage } = data;

    if (!email || !name) {
      return NextResponse.json({ error: 'Missing name or email' }, { status: 400 });
    }

    const enquiryData = {
      name,
      email,
      phone: phone || '',
      type: type || 'contact', // contact, booking, wholesale
      message: message || '',
      artist: artist || 'Any Available Artist',
      service: service || 'General Tattoo / Consultation',
      placement: placement || '',
      size: size || '',
      budget: budget || '',
      referenceImage: referenceImage || ''
    };

    const saved = await saveEnquiry(enquiryData);

    const ownerEmail = process.env.CONTACT_EMAIL || SITE.email;
    await sendEmail({
      to: ownerEmail,
      subject: `New ${saved.type.toUpperCase()} Enquiry #${saved.id} from ${saved.name}`,
      html: `
        <h2>New ${saved.type} enquiry #${saved.id}</h2>
        <p><strong>Name:</strong> ${saved.name}</p>
        <p><strong>Email:</strong> ${saved.email}</p>
        <p><strong>Phone:</strong> ${saved.phone}</p>
        <p><strong>Artist:</strong> ${saved.artist}</p>
        <p><strong>Service:</strong> ${saved.service}</p>
        <p><strong>Message:</strong> ${saved.message}</p>
      `
    });

    return NextResponse.json({ success: true, enquiry: saved });
  } catch (error) {
    console.error("API Error saving enquiry:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
