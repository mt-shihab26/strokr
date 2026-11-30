import { and, desc, eq, ne } from "drizzle-orm";
import { db } from "@/lib/server/db";
import { files, type fileableTypes } from "@/schemas";

export type TFileable = { type: (typeof fileableTypes)[number]; id: string };

const morph = (fileable: TFileable) =>
    and(eq(files.fileable_type, fileable.type), eq(files.fileable_id, fileable.id));

export const insertFile = async (file: typeof files.$inferInsert) => {
    await db.insert(files).values(file);
};

export const findFile = async (id: string) => {
    const [file] = await db.select().from(files).where(eq(files.id, id)).limit(1);
    return file;
};

export const findFileOf = async (fileable: TFileable) => {
    const [file] = await db
        .select()
        .from(files)
        .where(morph(fileable))
        .orderBy(desc(files.created_at))
        .limit(1);
    return file;
};

export const deleteFilesOf = async (fileable: TFileable, exceptId?: string) => {
    return db
        .delete(files)
        .where(and(morph(fileable), exceptId ? ne(files.id, exceptId) : undefined))
        .returning();
};
