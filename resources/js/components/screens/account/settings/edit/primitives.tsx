import type { ReactNode } from "react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export const Section = ({
    title,
    children,
    id,
}: {
    title: string;
    children: ReactNode;
    id?: string;
}) => {
    return (
        <section id={id} className={id === "shortcuts" ? "scroll-mt-28" : undefined}>
            <h2 className="mb-3 text-xs font-medium tracking-wider text-ink-500 uppercase">
                {title}
            </h2>
            <div className="divide-y divide-ink-900 border border-ink-900">{children}</div>
        </section>
    );
};

export const Row = ({
    label,
    hint,
    children,
}: {
    label: string;
    hint: string;
    children: ReactNode;
}) => {
    return (
        <div className="flex flex-wrap items-center justify-between gap-4 p-4">
            <div>
                <p className="text-sm text-ink-100">{label}</p>
                <p className="text-xs text-ink-500">{hint}</p>
            </div>
            {children}
        </div>
    );
};

export const Choice = ({ value, children }: { value: string; children: ReactNode }) => {
    return (
        <ToggleGroupItem
            value={value}
            className="h-auto min-w-0 cursor-pointer px-3 py-1 text-xs font-normal tracking-normal normal-case aria-pressed:bg-ink-800 aria-pressed:text-primary"
        >
            {children}
        </ToggleGroupItem>
    );
};

export const Choices = <T extends string | number>({
    value,
    onChange,
    children,
    error,
    options,
}: {
    value: T;
    onChange: (value: T) => void;
    children?: ReactNode;
    error?: string;
    options?: readonly T[];
}) => {
    return (
        <div className="grid gap-1">
            <ToggleGroup
                value={[String(value)]}
                onValueChange={(nextValue) => {
                    const selected = options?.find((option) => String(option) === nextValue[0]);
                    if (selected !== undefined) onChange(selected);
                    else if (nextValue[0]) onChange(nextValue[0] as T);
                }}
                aria-invalid={Boolean(error)}
                className="flex gap-1 bg-ink-900 p-1 font-mono text-sm"
                size="sm"
                spacing={0}
            >
                {options?.map((option) => (
                    <Choice key={option} value={String(option)}>
                        {option}
                    </Choice>
                ))}
                {children}
            </ToggleGroup>
            {error && (
                <span role="alert" className="text-xs text-rose-400">
                    {error}
                </span>
            )}
        </div>
    );
};
