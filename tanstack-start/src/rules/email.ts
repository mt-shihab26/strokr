import { z } from "zod";
import { email } from "./fields";
import { validate } from "./validate";

export const emailSchema = z.object({ email });

export type TEmailInput = z.input<typeof emailSchema>;

export const validateEmail = (input: TEmailInput) => validate(emailSchema, input);
