import { Redis } from '@upstash/redis';

// Checks multiple common env var variants for Upstash Redis REST URL and Token
const url = process.env.UPSTASH_REDIS_REST_URL || process.env.REDIS_URL || process.env.KV_REST_API_URL || '';
const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.REDIS_TOKEN || process.env.KV_REST_API_TOKEN || '';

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
