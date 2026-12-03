import type { TResult } from "@/types/validate";
import type { TPasswordInput } from "@/types/password";

import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { authMiddleware } from "@/middlewares/auth-middleware";
import { authServer } from "@/lib/server/auth-server";
import { isRateLimited, minute } from "@/lib/server/rate-limit";
import { findPasswordUpdatedAt } from "@/models/accounts";
import { passwordSchema } from "@/rules/password";

import { APIError } from "better-auth/api";

export const getPasswordUpdatedAt = createServerFn({ method: "GET" })
    .middleware([authMiddleware])
    .handler(async ({ context: { user } }) => findPasswordUpdatedAt(user.id));

export const changePassword = createServerFn({ method: "POST" })
    .middleware([authMiddleware])
    .validator(passwordSchema)
    .handler(async ({ data, context: { user } }): Promise<TResult<TPasswordInput>> => {
        if (isRateLimited(`password:${user.id}`, { limit: 5, window: 10 * minute })) {
            return { ok: false, errors: { form: "Too many attempts. Try again later." } };
        }

        try {
            await authServer.api.changePassword({
                body: {
                    currentPassword: data.current,
                    newPassword: data.password,
                    revokeOtherSessions: true,
                },
                headers: getRequestHeaders(),
            });
        } catch (error) {
            if (error instanceof APIError && error.body?.code === "INVALID_PASSWORD") {
                return { ok: false, errors: { current: "Current password is wrong." } };
            }
            if (error instanceof APIError) {
                return { ok: false, errors: { form: error.message } };
            }
            throw error;
        }

        return { ok: true };
    });
