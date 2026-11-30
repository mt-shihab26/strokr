import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { APIError } from "better-auth/api";
import { authServer } from "@/lib/server/auth-server";
import { hasValidVerification } from "@/models/verifications";
import {
    resetPasswordSchema,
    resetTokenSchema,
    type TResetPasswordInput,
} from "@/validations/reset-password";
import type { TResult } from "@/validations/validate";

export const isResetTokenValid = createServerFn({ method: "GET" })
    .validator(resetTokenSchema)
    .handler(async ({ data }) => hasValidVerification(`reset-password:${data.token}`));

export const resetPassword = createServerFn({ method: "POST" })
    .validator(resetPasswordSchema)
    .handler(async ({ data }): Promise<TResult<TResetPasswordInput>> => {
        try {
            await authServer.api.resetPassword({
                body: { token: data.token, newPassword: data.password },
                headers: getRequestHeaders(),
            });
            return { ok: true };
        } catch (error) {
            if (error instanceof APIError && error.status === "BAD_REQUEST") {
                return {
                    ok: false,
                    errors: {
                        form: "This reset link is invalid or has expired. Ask for a new one.",
                    },
                };
            }
            throw error;
        }
    });
