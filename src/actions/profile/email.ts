import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { authMiddleware } from "@/lib/server/auth-middleware";
import { authServer } from "@/lib/server/auth-server";
import { hour } from "@/lib/utils";
import { isRateLimited } from "@/lib/server/rate-limit";
import { emailSchema, type TEmailInput } from "@/rules/email";
import type { TResult } from "@/rules/validate";

export const changeEmail = createServerFn({ method: "POST" })
    .middleware([authMiddleware])
    .validator(emailSchema)
    .handler(async ({ data, context: { user } }): Promise<TResult<TEmailInput>> => {
        if (isRateLimited(`email:${user.id}`, { limit: 5, window: hour })) {
            return { ok: false, errors: { form: "Too many requests. Try again later." } };
        }

        if (data.email === user.email.toLowerCase()) {
            return { ok: false, errors: { email: "This is already your email." } };
        }

        await authServer.api.changeEmail({
            body: { newEmail: data.email, callbackURL: "/profile/edit" },
            headers: getRequestHeaders(),
        });

        return { ok: true };
    });
