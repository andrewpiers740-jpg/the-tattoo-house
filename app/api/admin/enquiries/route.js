import { NextResponse } from 'next/server';
import { getEnquiries } from '@/lib/enquiryStore';
import { checkAdminPasscode } from '@/lib/adminAuth';

export async function GET(req) {
  if (!checkAdminPasscode(req)) {
    return NextResponse.json({ error: 'Unauthorized. Invalid or missing admin passcode.' }, { status: 401 });
  }
  try {
    const enquiries = await getEnquiries();
    return NextResponse.json({ enquiries });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
