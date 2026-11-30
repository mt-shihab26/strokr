import { getRequestIP } from "@tanstack/react-start/server";

const hits = new Map<string, { count: number; resetAt: number }>();

setInterval(() => {
    const now = Date.now();
    for (const [key, hit] of hits) if (hit.resetAt <= now) hits.delete(key);
}, 60_000).unref();

export const isRateLimited = (key: string, limit: number, windowMs: number) => {
    const now = Date.now();
    const hit = hits.get(key);
    if (!hit || hit.resetAt <= now) {
        hits.set(key, { count: 1, resetAt: now + windowMs });
        return false;
    }
    hit.count++;
    return hit.count > limit;
};

export const getIP = () => getRequestIP() ?? "unknown";

export const minute = 60_000;
export const hour = 60 * minute;
