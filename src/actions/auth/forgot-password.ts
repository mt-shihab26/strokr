import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { authServer } from "@/lib/server/auth-server";
import { limits } from "@/lib/server/limits";
import { getIP, isRateLimited } from "@/lib/server/rate-limit";
import { forgotPasswordSchema } from "@/validations/forgot-password";

export const forgotPassword = createServerFn({ method: "POST" })
    .validator(forgotPasswordSchema)
    .handler(async ({ data }) => {
        if (
            isRateLimited(`forgot:email:${data.email}`, limits.forgotPasswordEmail) ||
            isRateLimited(`forgot:ip:${getIP()}`, limits.forgotPasswordIp)
        ) {
            throw new Error("Too many requests");
        }

        await authServer.api.requestPasswordReset({
            body: { email: data.email },
            headers: getRequestHeaders(),
        });
    });
