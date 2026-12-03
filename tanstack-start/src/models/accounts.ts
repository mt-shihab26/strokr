import { and, eq } from "drizzle-orm";
import { db } from "@/lib/server/db";
import { accounts } from "@/schemas";

export const findPasswordUpdatedAt = async (userId: string) => {
    const [account] = await db
        .select({ updated_at: accounts.updated_at })
        .from(accounts)
        .where(and(eq(accounts.user_id, userId), eq(accounts.provider_id, "credential")))
        .limit(1);
    return account?.updated_at ?? null;
};
