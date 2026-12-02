import { z } from "zod";
import type { TPasswordInput } from "@/types/password";
import { newPassword } from "./fields";
import { validate } from "./validate";

export const passwordSchema = z
    .object({
        current: z.string().min(1, "Enter your current password."),
        password: newPassword,
        confirm: z.string(),
    })
    .refine((data) => data.password === data.confirm, {
        message: "Passwords don't match.",
        path: ["confirm"],
    });

export const validatePassword = (input: TPasswordInput) => validate(passwordSchema, input);
