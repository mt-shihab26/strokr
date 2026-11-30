import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { authServer } from "@/lib/auth-server";
import { deleteImage, imageTypes, maxImageSize, saveImage } from "@/lib/images";

export type TPhotoResult = { ok: true } | { ok: false; error: string };

const getSessionUser = async () => {
    const session = await authServer.api.getSession({ headers: getRequestHeaders() });
    if (!session) throw new Error("Not signed in");
    return session.user;
};

export const uploadPhoto = createServerFn({ method: "POST" })
    .validator((data: FormData) => {
        if (!(data instanceof FormData)) throw new Error("Expected form data");
        const file = data.get("photo");
        if (!(file instanceof File)) throw new Error("Missing photo");
        return file;
    })
    .handler(async ({ data: file }): Promise<TPhotoResult> => {
        if (!imageTypes[file.type]) return { ok: false, error: "Use a PNG, JPG or WebP image." };
        if (file.size > maxImageSize) return { ok: false, error: "Image must be 2 MB or smaller." };

        const user = await getSessionUser();
        const image = await saveImage(file);
        await authServer.api.updateUser({ body: { image }, headers: getRequestHeaders() });
        await deleteImage(user.image);
        return { ok: true };
    });

export const removePhoto = createServerFn({ method: "POST" }).handler(async () => {
    const user = await getSessionUser();
    await authServer.api.updateUser({ body: { image: null }, headers: getRequestHeaders() });
    await deleteImage(user.image);
});
