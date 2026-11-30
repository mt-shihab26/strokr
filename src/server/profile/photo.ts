import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { authServer } from "@/lib/auth-server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { deleteImage, maxImageSize, saveImage } from "@/lib/images";
import { isRateLimited, minute } from "@/lib/rate-limit";
import { users } from "@/schemas";

export type TPhotoResult = { ok: true } | { ok: false; error: string };

const getSessionUser = async () => {
    const session = await authServer.api.getSession({ headers: getRequestHeaders() });
    if (!session) throw new Error("Not signed in");
    return session.user;
};

const setImage = async (userId: string, image: string | null) => {
    await db.update(users).set({ image }).where(eq(users.id, userId));
};

export const uploadPhoto = createServerFn({ method: "POST" })
    .validator((data: FormData) => {
        if (!(data instanceof FormData)) throw new Error("Expected form data");
        const file = data.get("photo");
        if (!(file instanceof File)) throw new Error("Missing photo");
        return file;
    })
    .handler(async ({ data: file }): Promise<TPhotoResult> => {
        const user = await getSessionUser();

        if (isRateLimited(`photo:${user.id}`, 10, 10 * minute)) {
            return { ok: false, error: "Too many uploads. Try again later." };
        }
        if (file.size > maxImageSize) return { ok: false, error: "Image must be 2 MB or smaller." };

        const image = await saveImage(file);
        if (!image) return { ok: false, error: "Use a PNG, JPG or WebP image." };

        try {
            await setImage(user.id, image);
        } catch (error) {
            await deleteImage(image);
            throw error;
        }
        await deleteImage(user.image);

        return { ok: true };
    });

export const removePhoto = createServerFn({ method: "POST" }).handler(async () => {
    const user = await getSessionUser();
    await setImage(user.id, null);
    await deleteImage(user.image);
});
