import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { authMiddleware } from "@/middlewares/auth-middleware";
import { authServer } from "@/lib/server/auth-server";
import { hour, isRateLimited, minute } from "@/lib/server/rate-limit";
import type { TResult } from "@/types/validate";

export const resendVerification = createServerFn({ method: "POST" })
    .middleware([authMiddleware])
    .handler(async ({ context: { user } }): Promise<TResult<object>> => {
        if (
            isRateLimited(`verify:minute:${user.id}`, { limit: 1, window: minute }) ||
            isRateLimited(`verify:hour:${user.id}`, { limit: 5, window: hour })
        ) {
            return { ok: false, errors: { form: "Too many requests. Try again later." } };
        }

        await authServer.api.sendVerificationEmail({
            body: { email: user.email, callbackURL: "/verify-email" },
            headers: getRequestHeaders(),
        });
        return { ok: true };
    });
