import { mkdirSync } from "fs";
import { readFile, unlink, writeFile } from "fs/promises";
import { join } from "path";
import { randomUUID } from "crypto";

export const imageTypes: Record<string, string> = {
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/webp": "webp",
};

const imagesDir = ".data/images";

mkdirSync(imagesDir, { recursive: true });

export const maxImageSize = 2 * 1024 * 1024;

const namePattern = /^[\w-]+\.(png|jpg|webp)$/;

export const saveImage = async (file: File) => {
    const name = `${randomUUID()}.${imageTypes[file.type]}`;
    await writeFile(join(imagesDir, name), Buffer.from(await file.arrayBuffer()));
    return `/api/images/${name}`;
};

export const deleteImage = async (url: string | null | undefined) => {
    const name = url?.startsWith("/api/images/") ? url.slice("/api/images/".length) : null;
    if (!name || !namePattern.test(name)) return;
    await unlink(join(imagesDir, name)).catch(() => {});
};

export const readImage = async (name: string) => {
    if (!namePattern.test(name)) return null;
    const data = await readFile(join(imagesDir, name)).catch(() => null);
    if (!data) return null;
    const type = Object.keys(imageTypes).find((key) => name.endsWith(`.${imageTypes[key]}`))!;
    return { data, type };
};
