import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/server/auth-middleware";
import { deleteImage, saveImage } from "@/lib/server/images";
import { limits } from "@/lib/server/limits";
import { isRateLimited } from "@/lib/server/rate-limit";
import { updateUserImage } from "@/models/users";
import { maxImageSize, type TPhotoInput } from "@/validations/photo";
import { messages } from "@/validations/messages";
import type { TResult } from "@/validations/validate";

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

        const image = await saveImage(file);
        if (!image) return { ok: false, errors: { photo: messages.imageType } };

        try {
            await updateUserImage(user.id, image);
        } catch (error) {
            await deleteImage(image);
            throw error;
        }
        await deleteImage(user.image);

        return { ok: true };
    });

export const removePhoto = createServerFn({ method: "POST" })
    .middleware([authMiddleware])
    .handler(async ({ context: { user } }) => {
        await updateUserImage(user.id, null);
        await deleteImage(user.image);
    });
