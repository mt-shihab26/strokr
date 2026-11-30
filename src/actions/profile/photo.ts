import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/server/auth-middleware";
import { deleteFilesFor, saveImage } from "@/lib/server/files";
import { limits } from "@/lib/server/limits";
import { isRateLimited } from "@/lib/server/rate-limit";
import { maxImageSize, type TPhotoInput } from "@/rules/photo";
import { messages } from "@/rules/messages";
import type { TResult } from "@/rules/validate";

export const uploadPhoto = createServerFn({ method: "POST" })
    .middleware([authMiddleware])
    .validator((data: FormData) => {
        if (!(data instanceof FormData)) throw new Error("Expected form data");
        const file = data.get("photo");
        if (!(file instanceof File)) throw new Error("Missing photo");
        return file;
    })
    .handler(async ({ data: file, context: { user } }): Promise<TResult<TPhotoInput>> => {
        if (isRateLimited(`photo:${user.id}`, limits.photoUpload)) {
            return { ok: false, errors: { form: "Too many uploads. Try again later." } };
        }
        if (file.size > maxImageSize) {
            return { ok: false, errors: { photo: messages.imageTooLarge } };
        }

        const owner = { type: "users", id: user.id } as const;
        const saved = await saveImage(owner, file, { public: true });
        if (!saved) return { ok: false, errors: { photo: messages.imageType } };

        await deleteFilesFor(owner, saved);

        return { ok: true };
    });

export const removePhoto = createServerFn({ method: "POST" })
    .middleware([authMiddleware])
    .handler(async ({ context: { user } }) => {
        await deleteFilesFor({ type: "users", id: user.id });
    });
