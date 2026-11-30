export const usernamePattern = /^[a-z0-9_-]{3,20}$/i;

export const maxImageSize = 2 * 1024 * 1024;

export const imageTypes = ["image/png", "image/jpeg", "image/webp"];

export const validatePhoto = ({ photo }: { photo: File | null }) => {
    if (!photo) return { photo: "Pick a photo to upload." };
    if (!imageTypes.includes(photo.type)) return { photo: "Use a PNG, JPG or WebP image." };
    if (photo.size > maxImageSize) return { photo: "Image must be 2 MB or smaller." };
    return {};
};
