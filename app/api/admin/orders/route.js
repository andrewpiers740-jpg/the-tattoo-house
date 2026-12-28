import { NextResponse } from 'next/server';
import { getOrders } from '@/lib/orderStore';
import { checkAdminPasscode } from '@/lib/adminAuth';

export async function GET(req) {
  if (!checkAdminPasscode(req)) {
    return NextResponse.json({ error: 'Unauthorized. Invalid or missing admin passcode.' }, { status: 401 });
  }
  try {
    const orders = await getOrders();
    return NextResponse.json({ orders });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
