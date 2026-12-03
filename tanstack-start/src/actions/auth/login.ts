import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { APIError } from "better-auth/api";
import { authServer } from "@/lib/server/auth-server";
import { getIP, hour, isRateLimited, minute } from "@/lib/server/rate-limit";
import { loginSchema, type TLoginInput } from "@/rules/login";
import type { TResult } from "@/types/validate";

export const login = createServerFn({ method: "POST" })
    .validator(loginSchema)
    .handler(async ({ data }): Promise<TResult<TLoginInput>> => {
        const ip = getIP();
        if (
            isRateLimited(`login:ip:${ip}`, { limit: 30, window: 15 * minute }) ||
            isRateLimited(`login:email:${data.email}:${ip}`, { limit: 10, window: 15 * minute }) ||
            isRateLimited(`login:email:${data.email}`, { limit: 100, window: hour })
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
