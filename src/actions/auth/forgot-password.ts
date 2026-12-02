import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { authServer } from "@/lib/server/auth-server";
import { getIP, hour, isRateLimited } from "@/lib/server/rate-limit";
import { forgotPasswordSchema } from "@/rules/forgot-password";

export const forgotPassword = createServerFn({ method: "POST" })
    .validator(forgotPasswordSchema)
    .handler(async ({ data }) => {
        if (
            isRateLimited(`forgot:email:${data.email}`, { limit: 3, window: hour }) ||
            isRateLimited(`forgot:ip:${getIP()}`, { limit: 10, window: hour })
        ) {
            throw new Error("Too many requests");
        }

        await authServer.api.requestPasswordReset({
            body: { email: data.email },
            headers: getRequestHeaders(),
        });
    });
