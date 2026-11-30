import { getRequestIP } from "@tanstack/react-start/server";
import { envServer } from "./env-server";
import type { TLimit } from "./limits";

const hits = new Map<string, { count: number; resetAt: number }>();

setInterval(() => {
    const now = Date.now();
    for (const [key, hit] of hits) if (hit.resetAt <= now) hits.delete(key);
}, 60_000).unref();

export const isRateLimited = (key: string, { limit, window }: TLimit) => {
    const now = Date.now();
    const hit = hits.get(key);
    if (!hit || hit.resetAt <= now) {
        hits.set(key, { count: 1, resetAt: now + window });
        return false;
    }
    hit.count++;
    return hit.count > limit;
};

export const getIP = () => getRequestIP({ xForwardedFor: envServer.TRUST_PROXY }) ?? "unknown";
