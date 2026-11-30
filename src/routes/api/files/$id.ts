import { createFileRoute } from "@tanstack/react-router";
import { readStoredFile } from "@/lib/server/files";

export const Route = createFileRoute("/api/files/$id")({
    server: {
        handlers: {
            GET: async ({ params }) => {
                const file = await readStoredFile(params.id);
                if (!file) return new Response("Not found", { status: 404 });
                return new Response(file.data, {
                    headers: {
                        "Content-Type": file.type,
                        "Cache-Control": "public, max-age=31536000, immutable",
                        "X-Content-Type-Options": "nosniff",
                    },
                });
            },
        },
    },
});
