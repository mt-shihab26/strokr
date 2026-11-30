import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { authServer } from "@/lib/auth-server";
import { hour, isRateLimited, minute } from "@/lib/rate-limit";

export const resendVerification = createServerFn({ method: "POST" }).handler(async () => {
    const headers = getRequestHeaders();
    const session = await authServer.api.getSession({ headers });
    if (!session) throw new Error("Not signed in");
    if (
        isRateLimited(`verify:minute:${session.user.id}`, 1, minute) ||
        isRateLimited(`verify:hour:${session.user.id}`, 5, hour)
    ) {
        throw new Error("Too many requests");
    }

    await authServer.api.sendVerificationEmail({
        body: { email: session.user.email, callbackURL: "/verify-email" },
        headers,
    });
});
