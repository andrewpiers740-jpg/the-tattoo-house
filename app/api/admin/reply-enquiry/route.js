import { NextResponse } from 'next/server';
import { getEnquiryById, updateEnquiryStatus } from '@/lib/enquiryStore';
import { checkAdminPasscode } from '@/lib/adminAuth';
import { sendEmail } from '@/lib/mailer';
import { enquiryReplyEmail } from '@/utils/emailTemplates';

export async function POST(req) {
  if (!checkAdminPasscode(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const { enquiryId, replyText } = await req.json();
    const enquiry = await getEnquiryById(enquiryId);
    if (!enquiry) {
      return NextResponse.json({ error: 'Enquiry not found' }, { status: 404 });
    }

    const html = enquiryReplyEmail(enquiry, replyText);
    const result = await sendEmail({
      to: enquiry.email,
      subject: `Response to your Enquiry #${enquiry.id} - The Tattoo House`,
      html
    });

    await updateEnquiryStatus(enquiryId, 'replied');

    return NextResponse.json({ success: true, result });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
