import { and, desc, eq, lt, or } from "drizzle-orm";
import { db } from "@/lib/server/db";
import { files, type fileableTypes } from "@/schemas";

export type TFileable = { type: (typeof fileableTypes)[number]; id: string };

type TFile = typeof files.$inferSelect;

const morph = (fileable: TFileable) =>
    and(eq(files.fileable_type, fileable.type), eq(files.fileable_id, fileable.id));

export const insertFile = async (file: typeof files.$inferInsert) => {
    const [inserted] = await db.insert(files).values(file).returning();
    return inserted;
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
        .orderBy(desc(files.created_at), desc(files.id))
        .limit(1);
    return file;
};

export const deleteFilesOf = async (fileable: TFileable, olderThan?: TFile) => {
    return db
        .delete(files)
        .where(
            and(
                morph(fileable),
                olderThan
                    ? or(
                          lt(files.created_at, olderThan.created_at),
                          and(
                              eq(files.created_at, olderThan.created_at),
                              lt(files.id, olderThan.id),
                          ),
                      )
                    : undefined,
            ),
        )
        .returning();
};
