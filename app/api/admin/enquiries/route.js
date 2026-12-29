import { NextResponse } from 'next/server';
import { getEnquiries } from '@/lib/enquiryStore';
import { requireAdmin } from '@/lib/adminAuth';
import { isStoreDurable } from '@/lib/redis';

export const dynamic = 'force-dynamic';

export async function GET(req) {
  const denied = requireAdmin(req);
  if (denied) return denied;
  try {
    const enquiries = await getEnquiries();
    return NextResponse.json({ enquiries, storageConfigured: isStoreDurable() });
  } catch (error) {
    console.error('API Error in /api/admin/enquiries:', error);
    return NextResponse.json({ error: 'Unable to load enquiries.' }, { status: 500 });
  }
}
