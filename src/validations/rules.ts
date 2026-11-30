import { z } from "zod";
import { minPasswordLength } from "@/lib/password";

export const usernamePattern = /^[a-z0-9_-]{3,20}$/i;

export const username = z.string().trim().regex(usernamePattern, "Use 3–20 letters, numbers, - or _.");

export const email = z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.email("Enter a valid email address."));

export const newPassword = z
    .string()
    .min(minPasswordLength, `Password must be at least ${minPasswordLength} characters.`);
