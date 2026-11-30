import { and, eq } from "drizzle-orm";
import { db } from "@/lib/server/db";
import { files, type fileableTypes } from "@/schemas";

export type TFileable = { type: (typeof fileableTypes)[number]; id: string };

export const insertFile = async (file: typeof files.$inferInsert) => {
    await db.insert(files).values(file);
};

export const findFile = async (id: string) => {
    const [file] = await db.select().from(files).where(eq(files.id, id)).limit(1);
    return file;
};

export const deleteFileOf = async (id: string, fileable: TFileable) => {
    const [file] = await db
        .delete(files)
        .where(
            and(
                eq(files.id, id),
                eq(files.fileable_type, fileable.type),
                eq(files.fileable_id, fileable.id),
            ),
        )
        .returning();
    return file;
};
