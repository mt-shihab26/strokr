import { z } from "zod";
import { minPasswordLength } from "@/lib/password";
import { messages } from "./messages";

export const usernamePattern = /^[a-z0-9_-]{3,20}$/i;

export const username = z
    .string()
    .trim()
    .regex(usernamePattern, messages.usernameFormat);

export const email = z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address."));

export const newPassword = z
    .string()
    .min(minPasswordLength, messages.passwordTooShort);
