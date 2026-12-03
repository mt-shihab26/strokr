import { z } from "zod";
import { newPassword } from "./fields";
import type { TErrors } from "@/types/validate";
import { validate } from "./validate";

export const resetPasswordSchema = z
    .object({
        token: z.string().min(1),
        password: newPassword,
        confirm: z.string(),
    })
    .refine((data) => data.password === data.confirm, {
        message: "Passwords don't match.",
        path: ["confirm"],
    });

export const resetTokenSchema = z.object({ token: z.string().min(1) });

export type TResetPasswordInput = z.input<typeof resetPasswordSchema>;
export type TResetPasswordErrors = TErrors<TResetPasswordInput>;

export const validateResetPassword = (input: TResetPasswordInput) =>
    validate(resetPasswordSchema, input);
