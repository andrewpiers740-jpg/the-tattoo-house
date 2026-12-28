import { Redis } from '@upstash/redis';

// Checks multiple common env var variants for Upstash Redis REST URL and Token
const url = process.env.UPSTASH_REDIS_REST_URL || process.env.REDIS_URL || process.env.KV_REST_API_URL || '';
const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.REDIS_TOKEN || process.env.KV_REST_API_TOKEN || '';

let redisClient = null;

if (url && token) {
  try {
    redisClient = new Redis({ url, token });
  } catch (e) {
    console.error("Failed to initialize Upstash Redis:", e);
  }
}

// In-memory fallback store for development or unconfigured state
const memoryStore = {
  orders: new Map(),
  enquiries: new Map()
};

export const redis = {
  async hset(key, fields) {
    if (redisClient) {
      return await redisClient.hset(key, fields);
    }
    // Fallback memory
    const map = key.startsWith('order') ? memoryStore.orders : memoryStore.enquiries;
    const id = fields.id || Math.random().toString(36).substring(7);
    map.set(id, { ...fields, id, createdAt: new Date().toISOString() });
    return 1;
  },
  async hgetall(key) {
    if (redisClient) {
      return await redisClient.hgetall(key);
    }
    return null;
  },
  async keys(pattern) {
    if (redisClient) {
      return await redisClient.keys(pattern);
    }
    const map = pattern.includes('order') ? memoryStore.orders : memoryStore.enquiries;
    return Array.from(map.keys());
  },
  async get(key) {
    if (redisClient) {
      return await redisClient.get(key);
    }
    const map = key.includes('order') ? memoryStore.orders : memoryStore.enquiries;
    return map.get(key) || null;
  },
  async set(key, val) {
    if (redisClient) {
      return await redisClient.set(key, val);
    }
    return true;
  },
  async del(key) {
    if (redisClient) {
      return await redisClient.del(key);
    }
    memoryStore.orders.delete(key);
    memoryStore.enquiries.delete(key);
    return 1;
  },
  async lpush(key, val) {
    if (redisClient) {
      return await redisClient.lpush(key, typeof val === 'string' ? val : JSON.stringify(val));
    }
    const map = key.includes('order') ? memoryStore.orders : memoryStore.enquiries;
    const id = Math.random().toString(36).substring(7);
    map.set(id, typeof val === 'string' ? JSON.parse(val) : val);
    return 1;
  },
  async lrange(key, start, stop) {
    if (redisClient) {
      return await redisClient.lrange(key, start, stop);
    }
    const map = key.includes('order') ? memoryStore.orders : memoryStore.enquiries;
    return Array.from(map.values());
  }
};
