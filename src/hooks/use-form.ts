import type { SubmitEvent } from "react";

import { useEffect, useRef, useState } from "react";

type TErrors<TData> = Partial<Record<keyof TData | "form", string>>;
type TResult<TData> = { ok: true } | { ok: false; errors: TErrors<TData> };

type TOptions<TData> = {
    validate?: (data: TData) => TErrors<TData>;
    submit: (data: TData) => Promise<TResult<TData> | void>;
    onSuccess?: () => unknown;
};

export const useForm = <TData extends Record<string, unknown>>(
    initial: TData,
    options: TOptions<TData>,
) => {
    const [data, setDataState] = useState(initial);
    const [errors, setErrors] = useState<TErrors<TData>>({});
    const [processing, setProcessing] = useState(false);
    const [recentlySuccessful, setRecentlySuccessful] = useState(false);
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

    useEffect(() => () => clearTimeout(timer.current), []);

    const setData = <K extends keyof TData>(key: K, value: TData[K]) => {
        setDataState((current) => ({ ...current, [key]: value }));
    };

    const reset = () => {
        setDataState(initial);
        setErrors({});
    };

    const submit = async (eventOrData?: SubmitEvent<HTMLFormElement> | TData) => {
        const isEvent = !!eventOrData && "nativeEvent" in eventOrData;
        if (isEvent) (eventOrData as SubmitEvent<HTMLFormElement>).preventDefault();
        const values = !eventOrData || isEvent ? data : (eventOrData as TData);
        if (values !== data) setDataState(values);
        setRecentlySuccessful(false);

        const clientErrors = options.validate?.(values) ?? {};
        setErrors(clientErrors);
        if (Object.keys(clientErrors).length > 0) return;

        setProcessing(true);
        try {
            const result = await options.submit(values);
            if (result && !result.ok) {
                setErrors(result.errors);
                return;
            }
            await options.onSuccess?.();
            setRecentlySuccessful(true);
            clearTimeout(timer.current);
            timer.current = setTimeout(() => setRecentlySuccessful(false), 2000);
        } catch {
            setErrors({ form: "Something went wrong. Try again." } as TErrors<TData>);
        } finally {
            setProcessing(false);
        }
    };

    return { data, setData, errors, processing, recentlySuccessful, submit, reset };
};
