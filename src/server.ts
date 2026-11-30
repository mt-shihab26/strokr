import { startWorker } from "@/lib/server/queue";

import handler, { createServerEntry } from "@tanstack/react-start/server-entry";

const maxBodySize = 3 * 1024 * 1024;

const securityHeaders = {
    "Content-Security-Policy": "frame-ancestors 'none'; base-uri 'self'; object-src 'none'",
    "X-Frame-Options": "DENY",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
};

startWorker();

export default createServerEntry({
    async fetch(request) {
        const length = request.headers.get("content-length");
        if (request.headers.has("transfer-encoding") && !length) {
            return new Response("Length required", { status: 411 });
        }
        if (Number(length) > maxBodySize) {
            return new Response("Payload too large", { status: 413 });
        }

        const response = await handler.fetch(request);
        const secured = new Response(response.body, response);
        for (const [name, value] of Object.entries(securityHeaders)) {
            secured.headers.set(name, value);
        }
        return secured;
    },
});
