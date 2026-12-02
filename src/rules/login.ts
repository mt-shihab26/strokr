import { z } from "zod";
import { email } from "./fields";
import type { TErrors } from "@/types/validate";
import { validate } from "./validate";

export const loginSchema = z.object({
    email,
    password: z.string().min(1, "Enter your password."),
    remember: z.boolean(),
});

export type TLoginInput = z.input<typeof loginSchema>;
export type TLoginErrors = TErrors<TLoginInput>;

export const validateLogin = (input: TLoginInput) => validate(loginSchema, input);
