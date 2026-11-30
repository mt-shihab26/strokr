import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { authMiddleware } from "@/lib/server/auth-middleware";
import { authServer } from "@/lib/server/auth-server";
import { limits } from "@/lib/server/limits";
import { isRateLimited } from "@/lib/server/rate-limit";

export const resendVerification = createServerFn({ method: "POST" })
    .middleware([authMiddleware])
    .handler(async ({ context: { user } }) => {
        if (
            isRateLimited(`verify:minute:${user.id}`, limits.verifyEmailMinute) ||
            isRateLimited(`verify:hour:${user.id}`, limits.verifyEmailHour)
        ) {
            throw new Error("Too many requests");
        }

        await authServer.api.sendVerificationEmail({
            body: { email: user.email, callbackURL: "/verify-email" },
            headers: getRequestHeaders(),
        });
    });
