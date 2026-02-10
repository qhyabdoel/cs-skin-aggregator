const cache = new Map<string, { data: any; expires: number }>();

export function getCache(key: string) {
    const entry = cache.get(key);
    if (!entry || Date.now() > entry.expires) return null;
    return entry.data;
}

export function setCache(key: string, data: any, ttl = 60000) {
    cache.set(key, { data, expires: Date.now() + ttl });
}