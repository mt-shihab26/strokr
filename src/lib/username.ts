import { and, ne, sql } from "drizzle-orm";
import { db } from "./db";
import { users } from "@/schemas";

export const usernamePattern = /^[a-z0-9_-]{3,20}$/i;

export const isUsernameTaken = async (username: string, exceptId?: string) => {
    const [taken] = await db
        .select({ id: users.id })
        .from(users)
        .where(
            and(
                sql`lower(${users.username}) = ${username.toLowerCase()}`,
                exceptId ? ne(users.id, exceptId) : undefined,
            ),
        )
        .limit(1);
    return !!taken;
};
