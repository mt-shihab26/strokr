import { mkdirSync } from "fs";
import { readFile, unlink, writeFile } from "fs/promises";
import { join } from "path";
import { randomUUID } from "crypto";

const imagesDir = ".data/images";

mkdirSync(imagesDir, { recursive: true });

export const maxImageSize = 2 * 1024 * 1024;

const contentTypes: Record<string, string> = {
    png: "image/png",
    jpg: "image/jpeg",
    webp: "image/webp",
};

const namePattern = /^[\w-]+\.(png|jpg|webp)$/;

const detectExtension = (bytes: Uint8Array) => {
    const ascii = (start: number, end: number) =>
        String.fromCharCode(...bytes.subarray(start, end));
    if (bytes[0] === 0x89 && ascii(1, 4) === "PNG") return "png";
    if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "jpg";
    if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "webp";
    return null;
};

const toName = (url: string | null | undefined) => {
    const name = url?.startsWith("/api/images/") ? url.slice("/api/images/".length) : null;
    return name && namePattern.test(name) ? name : null;
};

export const deleteImage = async (url: string | null | undefined) => {
    const name = toName(url);
    if (name) await unlink(join(imagesDir, name)).catch(() => {});
};

export const saveImage = async (file: File) => {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const extension = detectExtension(bytes);
    if (!extension) return null;

    const name = `${randomUUID()}.${extension}`;
    await writeFile(join(imagesDir, name), bytes);
    return `/api/images/${name}`;
};

export const readImage = async (name: string) => {
    if (!namePattern.test(name)) return null;
    const data = await readFile(join(imagesDir, name)).catch(() => null);
    if (!data) return null;
    return { data, type: contentTypes[name.split(".").pop()!] };
};
