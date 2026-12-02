import { and, eq, ne, sql } from "drizzle-orm";
import { db } from "@/lib/server/db";
import { users } from "@/schemas";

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

export const findUserIdByEmail = async (email: string) => {
    const [user] = await db
        .select({ id: users.id })
        .from(users)
        .where(sql`lower(${users.email}) = ${email.toLowerCase()}`)
        .limit(1);
    return user?.id;
};

export const updateUserProfile = async (
    id: string,
    profile: {
        username: string;
        bio: string | null;
        keyboard: string | null;
        country: string | null;
    },
) => {
    await db.update(users).set(profile).where(eq(users.id, id));
};
