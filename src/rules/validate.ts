import { z } from "zod";

export type TErrors<TInput> = Partial<Record<keyof TInput | "form", string>>;

export type TResult<TInput> = { ok: true } | { ok: false; errors: TErrors<TInput> };

export const validate = <TSchema extends z.ZodType>(schema: TSchema, input: z.input<TSchema>) => {
    const result = schema.safeParse(input);
    const errors: TErrors<z.input<TSchema>> = {};
    if (result.success) return errors;
    for (const [field, messages] of Object.entries(z.flattenError(result.error).fieldErrors)) {
        errors[field as keyof z.input<TSchema>] = (messages as string[] | undefined)?.[0];
    }
    return errors;
};
