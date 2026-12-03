import dotenv from "dotenv";
import { expand } from "dotenv-expand";
import { z } from "zod";

expand(dotenv.config({ quiet: true }));

const envSchema = z.object({
    APP_NAME: z.string().min(1).default("strokr"),
    APP_URL: z.url(),
    AUTH_SECRET: z.string().min(32, "Generate one with: openssl rand -base64 32"),
    TRUST_PROXY: z.stringbool().default(false),
    MAIL_HOST: z.string().min(1).default("smtp.gmail.com"),
    MAIL_PORT: z.coerce.number().int().positive().default(587),
    MAIL_USERNAME: z.string().min(1),
    MAIL_PASSWORD: z.string().min(1),
    MAIL_FROM_ADDRESS: z.email().optional(),
    MAIL_FROM_NAME: z.string().min(1).optional(),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
    throw new Error(`Invalid environment variables:\n${z.prettifyError(parsed.error)}`);
}

export const envServer = {
    ...parsed.data,
    MAIL_FROM_ADDRESS: parsed.data.MAIL_FROM_ADDRESS ?? parsed.data.MAIL_USERNAME,
    MAIL_FROM_NAME: parsed.data.MAIL_FROM_NAME ?? parsed.data.APP_NAME,
} as const;
