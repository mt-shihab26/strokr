import { and, eq, gt } from "drizzle-orm";
import { db } from "@/lib/server/db";
import { verifications } from "@/schemas";

export const hasValidVerification = async (identifier: string) => {
    const [verification] = await db
        .select({ id: verifications.id })
        .from(verifications)
        .where(
            and(eq(verifications.identifier, identifier), gt(verifications.expires_at, new Date())),
        )
        .limit(1);
    return !!verification;
};
