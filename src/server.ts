import { startWorker } from "@/lib/server/queue";

import handler, { createServerEntry } from "@tanstack/react-start/server-entry";

const maxBodySize = 3 * 1024 * 1024;

startWorker();

export default createServerEntry({
    fetch(request) {
        const length = request.headers.get("content-length");
        if (request.headers.has("transfer-encoding") && !length) {
            return new Response("Length required", { status: 411 });
        }
        if (Number(length) > maxBodySize) {
            return new Response("Payload too large", { status: 413 });
        }
        return handler.fetch(request);
    },
});
