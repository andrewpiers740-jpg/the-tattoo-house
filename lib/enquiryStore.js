import { redis } from './redis';

const ENQUIRIES_KEY = 'th_enquiries_list';

export async function saveEnquiry(enquiryData) {
  const id = `ENQ-${Math.floor(100000 + Math.random() * 900000)}`;
  const enquiry = {
    id,
    createdAt: new Date().toISOString(),
    status: 'new',
    ...enquiryData
  };
  await redis.lpush(ENQUIRIES_KEY, JSON.stringify(enquiry));
  await redis.set(`enquiry:${id}`, JSON.stringify(enquiry));
  return enquiry;
}

export async function getEnquiries() {
  const list = await redis.lrange(ENQUIRIES_KEY, 0, -1);
  if (!list || list.length === 0) return [];
  return list.map(item => (typeof item === 'string' ? JSON.parse(item) : item));
}

export async function getEnquiryById(id) {
  const val = await redis.get(`enquiry:${id}`);
  if (!val) {
    const all = await getEnquiries();
    return all.find(e => e.id === id) || null;
  }
  return typeof val === 'string' ? JSON.parse(val) : val;
}

export async function updateEnquiryStatus(id, status) {
  const enquiry = await getEnquiryById(id);
  if (!enquiry) return null;
  enquiry.status = status;
  await redis.set(`enquiry:${id}`, JSON.stringify(enquiry));
  const all = await getEnquiries();
  const updatedList = all.map(e => e.id === id ? enquiry : e);
  await redis.del(ENQUIRIES_KEY);
  for (const item of updatedList.reverse()) {
    await redis.lpush(ENQUIRIES_KEY, JSON.stringify(item));
  }
  return enquiry;
}

export async function deleteEnquiry(id) {
  await redis.del(`enquiry:${id}`);
  const all = await getEnquiries();
  const filtered = all.filter(e => e.id !== id);
  await redis.del(ENQUIRIES_KEY);
  for (const item of filtered.reverse()) {
    await redis.lpush(ENQUIRIES_KEY, JSON.stringify(item));
  }
  return true;
}
