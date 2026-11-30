import type { TErrors } from "./validate";

export const maxImageSize = 2 * 1024 * 1024;

export const imageTypes = ["image/png", "image/jpeg", "image/webp"];

export type TPhotoInput = { photo: File | null };
export type TPhotoErrors = TErrors<TPhotoInput>;

export const validatePhoto = ({ photo }: TPhotoInput): TPhotoErrors => {
    if (!photo) return { photo: "Pick a photo to upload." };
    if (!imageTypes.includes(photo.type)) return { photo: "Use a PNG, JPG or WebP image." };
    if (photo.size > maxImageSize) return { photo: "Image must be 2 MB or smaller." };
    return {};
};
