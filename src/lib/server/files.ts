import { mkdirSync } from "fs";
import { readFile, unlink, writeFile } from "fs/promises";
import { join } from "path";
import { randomUUID } from "crypto";
import { deleteFileOf, findFile, insertFile, type TFileable } from "@/models/files";

const filesDir = ".data/files";
const urlPrefix = "/api/files/";

mkdirSync(filesDir, { recursive: true });

const imageTypes = {
    png: "image/png",
    jpg: "image/jpeg",
    webp: "image/webp",
};

const detectImage = (bytes: Uint8Array) => {
    const ascii = (start: number, end: number) =>
        String.fromCharCode(...bytes.subarray(start, end));
    if (bytes[0] === 0x89 && ascii(1, 4) === "PNG") return "png";
    if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "jpg";
    if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "webp";
    return null;
};

export const fileUrl = (id: string) => `${urlPrefix}${id}`;

export const fileIdFromUrl = (url: string | null | undefined) =>
    url?.startsWith(urlPrefix) ? url.slice(urlPrefix.length) : null;

export const saveImage = async (fileable: TFileable, file: File) => {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const extension = detectImage(bytes);
    if (!extension) return null;

    const id = randomUUID();
    const name = `${id}.${extension}`;
    await writeFile(join(filesDir, name), bytes);
    try {
        await insertFile({
            id,
            fileable_type: fileable.type,
            fileable_id: fileable.id,
            name,
            type: imageTypes[extension],
            size: bytes.length,
        });
    } catch (error) {
        await unlink(join(filesDir, name)).catch(() => {});
        throw error;
    }
    return id;
};

export const readStoredFile = async (id: string) => {
    const file = await findFile(id);
    if (!file) return null;
    const data = await readFile(join(filesDir, file.name)).catch(() => null);
    if (!data) return null;
    return { data, type: file.type };
};

export const deleteFile = async (id: string | null, fileable: TFileable) => {
    if (!id) return;
    const file = await deleteFileOf(id, fileable);
    if (file) await unlink(join(filesDir, file.name)).catch(() => {});
};
