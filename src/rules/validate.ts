import { z } from "zod";
import type { TErrors } from "@/types/validate";

export const validate = <TSchema extends z.ZodType>(schema: TSchema, input: z.input<TSchema>) => {
    const result = schema.safeParse(input);
    const errors: TErrors<z.input<TSchema>> = {};
    if (result.success) return errors;
    for (const [field, messages] of Object.entries(z.flattenError(result.error).fieldErrors)) {
        errors[field as keyof z.input<TSchema>] = (messages as string[] | undefined)?.[0];
    }
    return errors;
};
