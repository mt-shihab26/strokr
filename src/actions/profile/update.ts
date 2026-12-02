import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/middlewares/auth-middleware";
import { isRateLimited, minute } from "@/lib/server/rate-limit";
import { isUsernameTaken, updateUserProfile } from "@/models/users";
import { profileSchema, type TProfileInput } from "@/rules/profile";
import { messages } from "@/rules/messages";
import type { TResult } from "@/types/validate";

export const updateProfile = createServerFn({ method: "POST" })
    .middleware([authMiddleware])
    .validator(profileSchema)
    .handler(async ({ data, context: { user } }): Promise<TResult<TProfileInput>> => {
        if (isRateLimited(`profile:${user.id}`, { limit: 20, window: 10 * minute })) {
            return { ok: false, errors: { form: "Too many changes. Try again later." } };
        }

        if (await isUsernameTaken(data.username, user.id)) {
            return { ok: false, errors: { username: messages.usernameTaken } };
        }

        await updateUserProfile(user.id, {
            username: data.username,
            bio: data.bio,
            keyboard: data.keyboard,
            country: data.country,
        });

        return { ok: true };
    });
