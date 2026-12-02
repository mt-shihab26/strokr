import type { z } from "zod";
import type { passwordSchema } from "@/rules/password";

export type TPasswordInput = z.input<typeof passwordSchema>;
