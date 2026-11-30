import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { APIError } from "better-auth/api";
import { authServer } from "@/lib/server/auth-server";
import { limits } from "@/lib/server/limits";
import { getIP, isRateLimited } from "@/lib/server/rate-limit";
import { loginSchema, type TLoginInput } from "@/validations/login";
import type { TResult } from "@/validations/validate";

export const login = createServerFn({ method: "POST" })
    .validator(loginSchema)
    .handler(async ({ data }): Promise<TResult<TLoginInput>> => {
        if (
            isRateLimited(`login:email:${data.email}`, limits.loginEmail) ||
            isRateLimited(`login:ip:${getIP()}`, limits.loginIp)
        ) {
            return {
                ok: false,
                errors: { form: "Too many attempts. Try again in a few minutes." },
            };
        }

        try {
            await authServer.api.signInEmail({
                body: { email: data.email, password: data.password, rememberMe: data.remember },
                headers: getRequestHeaders(),
            });
            return { ok: true };
        } catch (error) {
            if (error instanceof APIError && error.status === "UNAUTHORIZED") {
                return { ok: false, errors: { form: "Invalid email or password." } };
            }
            throw error;
        }
    });
