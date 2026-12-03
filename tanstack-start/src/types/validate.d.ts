export type TErrors<TInput> = Partial<Record<keyof TInput | "form", string>>;

export type TResult<TInput> = { ok: true } | { ok: false; errors: TErrors<TInput> };
