import { z } from "zod";
import { countries } from "@/lib/countries";
import { username } from "./fields";
import type { TErrors } from "@/types/validate";
import { validate } from "./validate";

export const maxBioLength = 160;

const optionalText = (max: number, message: string) =>
    z
        .string()
        .trim()
        .max(max, message)
        .transform((value) => value || null);

export const profileSchema = z.object({
    username,
    bio: optionalText(maxBioLength, `Bio must be ${maxBioLength} characters or fewer.`),
    keyboard: optionalText(60, "Keyboard must be 60 characters or fewer."),
    country: z
        .union([z.enum(countries), z.literal("")], "Pick a country from the list.")
        .transform((value) => value || null),
});

export type TProfileInput = z.input<typeof profileSchema>;
export type TProfileErrors = TErrors<TProfileInput>;

export const validateProfile = (input: TProfileInput) => validate(profileSchema, input);
