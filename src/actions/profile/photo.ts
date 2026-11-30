import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/server/auth-middleware";
import { deleteFile, fileIdFromUrl, fileUrl, saveImage } from "@/lib/server/files";
import { limits } from "@/lib/server/limits";
import { isRateLimited } from "@/lib/server/rate-limit";
import { updateUserImage } from "@/models/users";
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
        const owner = { type: "users", id: user.id } as const;
        if (isRateLimited(`photo:${user.id}`, limits.photoUpload)) {
            return { ok: false, errors: { form: "Too many uploads. Try again later." } };
        }
        if (file.size > maxImageSize) {
            return { ok: false, errors: { photo: messages.imageTooLarge } };
        }

        const id = await saveImage(owner, file);
        if (!id) return { ok: false, errors: { photo: messages.imageType } };

        try {
            await updateUserImage(user.id, fileUrl(id));
        } catch (error) {
            await deleteFile(id, owner);
            throw error;
        }
        await deleteFile(fileIdFromUrl(user.image), owner);

        return { ok: true };
    });

export const removePhoto = createServerFn({ method: "POST" })
    .middleware([authMiddleware])
    .handler(async ({ context: { user } }) => {
        const owner = { type: "users", id: user.id } as const;
        await updateUserImage(user.id, null);
        await deleteFile(fileIdFromUrl(user.image), owner);
    });
