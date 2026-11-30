import { and, eq } from "drizzle-orm";
import { db } from "@/lib/server/db";
import { files } from "@/schemas";

export const insertFile = async (file: typeof files.$inferInsert) => {
    await db.insert(files).values(file);
};

export const findFile = async (id: string) => {
    const [file] = await db.select().from(files).where(eq(files.id, id)).limit(1);
    return file;
};

export const deleteUserFile = async (id: string, userId: string) => {
    const [file] = await db
        .delete(files)
        .where(and(eq(files.id, id), eq(files.user_id, userId)))
        .returning();
    return file;
};
