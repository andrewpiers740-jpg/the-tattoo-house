import { randomUUID } from 'node:crypto';
import { redis } from './redis';

const TTL_SECONDS = 60 * 60 * 24 * 90; // payment links expire after 90 days
const TOKEN_PATTERN = /^[0-9a-f-]{36}$/;
const keyFor = (token) => `payment:${token}`;

export async function savePaymentRequest(data) {
  const payment = {
    token: randomUUID(),
    status: 'sent',
    createdAt: new Date().toISOString(),
    ...data
  };
  await redis.set(keyFor(payment.token), JSON.stringify(payment), { ex: TTL_SECONDS });
  return payment;
}

export async function getPaymentRequest(token) {
  if (!TOKEN_PATTERN.test(String(token || ''))) return null;
  const val = await redis.get(keyFor(token));
  if (!val) return null;
  return typeof val === 'string' ? JSON.parse(val) : val;
}

export async function markReceiptReceived(payment) {
  const updated = { ...payment, status: 'receipt-received', receiptAt: new Date().toISOString() };
  await redis.set(keyFor(payment.token), JSON.stringify(updated), { ex: TTL_SECONDS });
  return updated;
}
