import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { authServer } from "@/lib/server/auth-server";
import { getIP, hour, isRateLimited } from "@/lib/server/rate-limit";
import { forgotPasswordSchema, type TForgotPasswordInput } from "@/rules/forgot-password";
import type { TResult } from "@/types/validate";

export const forgotPassword = createServerFn({ method: "POST" })
    .validator(forgotPasswordSchema)
    .handler(async ({ data }): Promise<TResult<TForgotPasswordInput>> => {
        const ip = getIP();
        if (
            isRateLimited(`forgot:ip:${ip}`, { limit: 10, window: hour }) ||
            isRateLimited(`forgot:email:${data.email}:${ip}`, { limit: 3, window: hour })
        ) {
            return { ok: false, errors: { form: "Too many requests. Try again later." } };
        }

        if (isRateLimited(`forgot:email:${data.email}`, { limit: 10, window: hour })) {
            return { ok: true };
        }

        await authServer.api.requestPasswordReset({
            body: { email: data.email },
            headers: getRequestHeaders(),
        });
        return { ok: true };
    });
