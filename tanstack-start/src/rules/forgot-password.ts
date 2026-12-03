import { z } from "zod";
import { email } from "./fields";
import { validate } from "./validate";

export const forgotPasswordSchema = z.object({ email });

export type TForgotPasswordInput = z.input<typeof forgotPasswordSchema>;

export const validateForgotPassword = (input: TForgotPasswordInput) =>
    validate(forgotPasswordSchema, input).email;
