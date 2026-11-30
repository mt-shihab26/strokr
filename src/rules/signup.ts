import { z } from "zod";
import { email, newPassword, username } from "./fields";
import { validate, type TErrors } from "./validate";

export const signupSchema = z.object({
    username,
    email,
    password: newPassword,
    showOnLeaderboard: z.boolean(),
});

export type TSignupInput = z.input<typeof signupSchema>;
export type TSignupErrors = TErrors<TSignupInput>;

export const validateSignup = (input: TSignupInput) => validate(signupSchema, input);
