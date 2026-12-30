import { Redis } from '@upstash/redis';

// Vercel's Upstash add-on sets KV_REST_API_* plus a rediss:// REDIS_URL, which the REST client can't use,
// so take the first pair with an https address.
const { env } = process;
const [url, token] = [
  [env.UPSTASH_REDIS_REST_URL, env.UPSTASH_REDIS_REST_TOKEN],
  [env.KV_REST_API_URL, env.KV_REST_API_TOKEN],
  [env.REDIS_URL, env.REDIS_TOKEN],
].find(([address, key]) => address?.startsWith('https://') && key) || [];

let redisClient = null;

if (url && token) {
  try {
    redisClient = new Redis({ url, token });
  } catch (e) {
    console.error('Failed to initialize Upstash Redis:', e);
  }
}

// In-memory fallback for local development. It is lost on restart and is not
// shared between serverless instances, so it never counts as durable storage.
const memory = (globalThis.__tthMemoryStore ??= new Map());

export function isStoreDurable() {
  return Boolean(redisClient);
}

export const redis = {
  async get(key) {
    if (redisClient) return redisClient.get(key);
    return memory.get(key) ?? null;
  },
  async set(key, val, options) {
    if (redisClient) return redisClient.set(key, val, options);
    memory.set(key, val);
    return 'OK';
  },
  async del(key) {
    if (redisClient) return redisClient.del(key);
    return memory.delete(key) ? 1 : 0;
  },
  async lpush(key, val) {
    if (redisClient) return redisClient.lpush(key, val);
    const list = [val, ...(memory.get(key) || [])];
    memory.set(key, list);
    return list.length;
  },
  async lrange(key, start, stop) {
    if (redisClient) return redisClient.lrange(key, start, stop);
    const list = memory.get(key) || [];
    return list.slice(start, stop === -1 ? undefined : stop + 1);
  }
};
