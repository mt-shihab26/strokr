import { sendEmail, type TEmail } from "./mailer";
import {
    claimNextJob,
    insertJob,
    markJobDone,
    markJobFailed,
    purgeFinishedJobs,
    recoverStuckJobs,
} from "@/models/jobs";

type TJobs = {
    email: TEmail;
};

const handlers: { [K in keyof TJobs]: (payload: TJobs[K]) => Promise<void> } = {
    email: sendEmail,
};

const maxAttempts = 5;
const pollIntervalMs = 2000;
const stuckAfterMs = 5 * 60 * 1000;
const purgeIntervalMs = 60 * 60 * 1000;
const keepFinishedMs = 24 * 60 * 60 * 1000;

const retryDelayMs = (attempts: number) => 30_000 * 2 ** (attempts - 1);

export const enqueue = async <K extends keyof TJobs>(type: K, payload: TJobs[K]) => {
    const job = await insertJob(type, payload);
    console.info(`[queue] job ${job.id} (${type}) queued`);
};

const runNext = async () => {
    const job = await claimNextJob();
    if (!job) return false;

    const label = `job ${job.id} (${job.type})`;
    const startedAt = Date.now();
    console.info(`[queue] ${label} started, attempt ${job.attempts}`);

    try {
        const handler = handlers[job.type as keyof TJobs];
        if (!handler) throw new Error(`No handler for job type "${job.type}"`);
        await handler(job.payload as TJobs[keyof TJobs]);
        await markJobDone(job.id);
        console.info(`[queue] ${label} finished in ${Date.now() - startedAt}ms`);
    } catch (error) {
        const failed = job.attempts >= maxAttempts;
        await markJobFailed(
            job.id,
            failed,
            new Date(Date.now() + retryDelayMs(job.attempts)),
            error instanceof Error ? error.message : String(error),
        );
        console.error(
            failed
                ? `[queue] ${label} failed after ${job.attempts} attempts, giving up`
                : `[queue] ${label} attempt ${job.attempts} failed, retrying in ${retryDelayMs(job.attempts) / 1000}s`,
            error,
        );
    }

    return true;
};

const globalWorker = globalThis as typeof globalThis & { __queueWorker?: boolean };

export const startWorker = () => {
    if (globalWorker.__queueWorker) return;
    globalWorker.__queueWorker = true;

    let busy = false;
    const tick = async () => {
        if (busy) return;
        busy = true;
        try {
            while (await runNext()) {}
        } catch (error) {
            console.error("[queue] worker error", error);
        } finally {
            busy = false;
        }
    };

    const purge = () =>
        purgeFinishedJobs(new Date(Date.now() - keepFinishedMs)).catch((error) =>
            console.error("[queue] purge error", error),
        );

    void recoverStuckJobs(new Date(Date.now() - stuckAfterMs)).then(tick);
    void purge();
    setInterval(() => void tick(), pollIntervalMs).unref();
    setInterval(() => void purge(), purgeIntervalMs).unref();
};
