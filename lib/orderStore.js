import { redis } from './redis';

const ORDERS_KEY = 'th_orders_list';

export async function saveOrder(orderData) {
  const id = `${SITE_ORDER_PREFIX()}${Math.floor(100000 + Math.random() * 900000)}`;
  const order = {
    id,
    createdAt: new Date().toISOString(),
    status: 'new',
    paymentStatus: 'pending',
    ...orderData
  };
  await redis.lpush(ORDERS_KEY, JSON.stringify(order));
  await redis.set(`order:${id}`, JSON.stringify(order));
  return order;
}

export async function getOrders() {
  const list = await redis.lrange(ORDERS_KEY, 0, -1);
  if (!list || list.length === 0) return [];
  return list.map(item => (typeof item === 'string' ? JSON.parse(item) : item));
}

export async function getOrderById(id) {
  const val = await redis.get(`order:${id}`);
  if (!val) {
    const all = await getOrders();
    return all.find(o => o.id === id) || null;
  }
  return typeof val === 'string' ? JSON.parse(val) : val;
}

export async function updateOrderStatus(id, status, paymentStatus) {
  const order = await getOrderById(id);
  if (!order) return null;
  if (status) order.status = status;
  if (paymentStatus) order.paymentStatus = paymentStatus;
  await redis.set(`order:${id}`, JSON.stringify(order));
  // Update in list as well
  const all = await getOrders();
  const updatedList = all.map(o => o.id === id ? order : o);
  // Re-push list
  await redis.del(ORDERS_KEY);
  for (const item of updatedList.reverse()) {
    await redis.lpush(ORDERS_KEY, JSON.stringify(item));
  }
  return order;
}

export async function deleteOrder(id) {
  await redis.del(`order:${id}`);
  const all = await getOrders();
  const filtered = all.filter(o => o.id !== id);
  await redis.del(ORDERS_KEY);
  for (const item of filtered.reverse()) {
    await redis.lpush(ORDERS_KEY, JSON.stringify(item));
  }
  return true;
}

function SITE_ORDER_PREFIX() {
  return "TAT-";
}
