import { and, eq, inArray, lte, sql } from "drizzle-orm";
import { db } from "@/lib/server/db";
import { jobs } from "@/schemas";

export const insertJob = async (type: string, payload: unknown) => {
    const [job] = await db.insert(jobs).values({ type, payload }).returning({ id: jobs.id });
    return job;
};

export const claimNextJob = async () => {
    const [job] = await db
        .update(jobs)
        .set({ status: "running", attempts: sql`${jobs.attempts} + 1` })
        .where(
            eq(
                jobs.id,
                sql`(select ${jobs.id} from ${jobs} where ${jobs.status} = 'pending' and ${jobs.run_at} <= ${Date.now()} order by ${jobs.run_at} limit 1)`,
            ),
        )
        .returning();
    return job;
};

export const markJobDone = async (id: number) => {
    await db.update(jobs).set({ status: "done", last_error: null }).where(eq(jobs.id, id));
};

export const markJobFailed = async (id: number, failed: boolean, runAt: Date, error: string) => {
    await db
        .update(jobs)
        .set({ status: failed ? "failed" : "pending", run_at: runAt, last_error: error })
        .where(eq(jobs.id, id));
};

export const recoverStuckJobs = async (before: Date) => {
    await db
        .update(jobs)
        .set({ status: "pending" })
        .where(and(eq(jobs.status, "running"), lte(jobs.updated_at, before)));
};

export const purgeFinishedJobs = async (before: Date) => {
    await db
        .delete(jobs)
        .where(and(inArray(jobs.status, ["done", "failed"]), lte(jobs.updated_at, before)));
};
