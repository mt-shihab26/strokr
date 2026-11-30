import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { z } from "zod";
import { authServer } from "@/lib/auth-server";
import { countries } from "@/lib/countries";
import { isRateLimited, minute } from "@/lib/rate-limit";
import { usernamePattern } from "@/lib/validation";
import { isUsernameTaken, updateUserProfile } from "@/models/users";

export const maxBioLength = 160;

const optionalText = (max: number, message: string) =>
    z
        .string()
        .trim()
        .max(max, message)
        .transform((value) => value || null);

export const profileSchema = z.object({
    username: z.string().trim().regex(usernamePattern, "Use 3–20 letters, numbers, - or _."),
    bio: optionalText(maxBioLength, `Bio must be ${maxBioLength} characters or fewer.`),
    keyboard: optionalText(60, "Keyboard must be 60 characters or fewer."),
    country: z
        .union([z.enum(countries), z.literal("")], "Pick a country from the list.")
        .transform((value) => value || null),
});

export type TProfileInput = z.input<typeof profileSchema>;
export type TProfileErrors = Partial<Record<keyof TProfileInput | "form", string>>;
export type TProfileResult = { ok: true } | { ok: false; errors: TProfileErrors };

export const validateProfile = (input: TProfileInput) => {
    const result = profileSchema.safeParse(input);
    if (result.success) return {};
    const { fieldErrors } = z.flattenError(result.error);
    const errors: TProfileErrors = {};
    for (const [field, messages] of Object.entries(fieldErrors)) {
        errors[field as keyof TProfileInput] = messages?.[0];
    }
    return errors;
};

export const updateProfile = createServerFn({ method: "POST" })
    .validator(profileSchema)
    .handler(async ({ data }): Promise<TProfileResult> => {
        const session = await authServer.api.getSession({ headers: getRequestHeaders() });
        if (!session) throw new Error("Not signed in");

        if (isRateLimited(`profile:${session.user.id}`, 20, 10 * minute)) {
            return { ok: false, errors: { form: "Too many changes. Try again later." } };
        }

        if (await isUsernameTaken(data.username, session.user.id)) {
            return { ok: false, errors: { username: "This username is already taken." } };
        }

        await updateUserProfile(session.user.id, {
            username: data.username,
            bio: data.bio,
            keyboard: data.keyboard,
            country: data.country,
        });

        return { ok: true };
    });
