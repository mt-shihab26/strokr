import type { TResult } from "@/types/validate";
import type { TEmailInput } from "@/rules/email";

import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { authMiddleware } from "@/middlewares/auth-middleware";
import { authServer } from "@/lib/server/auth-server";
import { hour, isRateLimited } from "@/lib/server/rate-limit";
import { emailSchema } from "@/rules/email";
import { messages } from "@/rules/messages";
import { findUserIdByEmail } from "@/models/users";

import { APIError } from "better-auth/api";

export const changeEmail = createServerFn({ method: "POST" })
    .middleware([authMiddleware])
    .validator(emailSchema)
    .handler(async ({ data, context: { user } }): Promise<TResult<TEmailInput>> => {
        if (isRateLimited(`email:${user.id}`, { limit: 5, window: hour })) {
            return { ok: false, errors: { form: "Too many requests. Try again later." } };
        }
        const ownerId = await findUserIdByEmail(data.email);
        if (ownerId === user.id) {
            return { ok: false, errors: { email: "This is already your email." } };
        }
        if (ownerId) {
            return { ok: false, errors: { email: messages.emailTaken } };
        }
        try {
            await authServer.api.changeEmail({
                body: { newEmail: data.email, callbackURL: "/profile/edit" },
                headers: getRequestHeaders(),
            });
        } catch (error) {
            if (error instanceof APIError) {
                return { ok: false, errors: { email: error.message } };
            }
            throw error;
        }
        return { ok: true };
    });
