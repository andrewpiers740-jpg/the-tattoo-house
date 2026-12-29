import { NextResponse } from 'next/server';
import { getEnquiryById, updateEnquiryStatus } from '@/lib/enquiryStore';
import { requireAdmin } from '@/lib/adminAuth';
import { sendEmail } from '@/lib/mailer';
import { enquiryReplyEmail } from '@/utils/emailTemplates';

export async function POST(req) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  try {
    const { enquiryId, replyText } = await req.json();
    if (!String(replyText || '').trim()) {
      return NextResponse.json({ error: 'Reply text is required.' }, { status: 400 });
    }
    const enquiry = await getEnquiryById(enquiryId);
    if (!enquiry) {
      return NextResponse.json({ error: 'Enquiry not found' }, { status: 404 });
    }

    const result = await sendEmail({
      to: enquiry.email,
      subject: `Response to your Enquiry #${enquiry.id} - The Tattoo House`,
      html: enquiryReplyEmail(enquiry, String(replyText))
    });
    if (!result.sent) {
      return NextResponse.json({ error: 'The reply was not sent. Check the SMTP settings.' }, { status: 503 });
    }

    await updateEnquiryStatus(enquiryId, 'replied');
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('API Error in /api/admin/reply-enquiry:', error);
    return NextResponse.json({ error: 'Unable to send the reply.' }, { status: 500 });
  }
}
