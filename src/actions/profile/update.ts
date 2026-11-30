import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/server/auth-middleware";
import { limits } from "@/lib/server/limits";
import { isRateLimited } from "@/lib/server/rate-limit";
import { isUsernameTaken, updateUserProfile } from "@/models/users";
import { profileSchema, type TProfileInput } from "@/validations/profile";
import { messages } from "@/validations/messages";
import type { TResult } from "@/validations/validate";

export const updateProfile = createServerFn({ method: "POST" })
    .middleware([authMiddleware])
    .validator(profileSchema)
    .handler(async ({ data, context: { user } }): Promise<TResult<TProfileInput>> => {
        if (isRateLimited(`profile:${user.id}`, limits.profileUpdate)) {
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
