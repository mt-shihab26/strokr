import { createFileRoute } from "@tanstack/react-router";
import { readImage } from "@/lib/server/images";

export const Route = createFileRoute("/api/images/$name")({
    server: {
        handlers: {
            GET: async ({ params }) => {
                const image = await readImage(params.name);
                if (!image) return new Response("Not found", { status: 404 });
                return new Response(image.data, {
                    headers: {
                        "Content-Type": image.type,
                        "Cache-Control": "public, max-age=31536000, immutable",
                        "X-Content-Type-Options": "nosniff",
                    },
                });
            },
        },
    },
});
