import { mkdirSync } from "fs";
import { readFile, unlink, writeFile } from "fs/promises";
import { join } from "path";
import { randomUUID } from "crypto";
import {
    deleteFilesOf,
    findFile,
    findFileOf,
    insertFile,
    type TFileable,
} from "@/models/files";

const filesDir = ".data/files";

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

export const fileUrl = (id: string) => `/api/files/${id}`;

export const fileUrlOf = async (fileable: TFileable) => {
    const file = await findFileOf(fileable);
    return file ? fileUrl(file.id) : null;
};

export const saveImage = async (
    fileable: TFileable,
    file: File,
    options: { public: boolean },
) => {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const extension = detectImage(bytes);
    if (!extension) return null;

    const id = randomUUID();
    const name = `${id}.${extension}`;
    await writeFile(join(filesDir, name), bytes);
    try {
        return await insertFile({
            id,
            fileable_type: fileable.type,
            fileable_id: fileable.id,
            name,
            type: imageTypes[extension],
            size: bytes.length,
            public: options.public,
        });
    } catch (error) {
        await unlink(join(filesDir, name)).catch(() => {});
        throw error;
    }
};

export const readStoredFile = async (id: string) => {
    const file = await findFile(id);
    if (!file?.public) return null;
    const data = await readFile(join(filesDir, file.name)).catch(() => null);
    if (!data) return null;
    return { data, type: file.type };
};

export const deleteFilesFor = async (
    fileable: TFileable,
    olderThan?: Parameters<typeof deleteFilesOf>[1],
) => {
    const deleted = await deleteFilesOf(fileable, olderThan);
    await Promise.all(
        deleted.map((file) => unlink(join(filesDir, file.name)).catch(() => {})),
    );
};
