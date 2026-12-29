import { createHash, timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';

const digest = (value) => createHash('sha256').update(String(value)).digest();

/**
 * Returns null when the request may proceed, otherwise the error response to send.
 * There is deliberately no fallback passcode: without ADMIN_PASSCODE the portal stays shut.
 */
export function requireAdmin(req) {
  const expected = process.env.ADMIN_PASSCODE;
  if (!expected) {
    return NextResponse.json(
      { error: 'Admin portal is not configured. Set ADMIN_PASSCODE in the hosting environment.' },
      { status: 503 }
    );
  }
  const provided = req.headers.get('x-admin-passcode') || '';
  if (!timingSafeEqual(digest(provided), digest(expected))) {
    return NextResponse.json({ error: 'Invalid admin passcode.' }, { status: 401 });
  }
  return null;
}
