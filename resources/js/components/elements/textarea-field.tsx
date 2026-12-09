import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type TProps = Omit<ComponentProps<typeof Textarea>, "onChange">;

export const TextareaField = ({
    label,
    aside,
    error,
    className,
    onChange,
    ...props
}: TProps & {
    label?: ReactNode;
    aside?: ReactNode;
    error?: ReactNode;
    onChange: (v: string) => void;
}) => {
    return (
        <Label className="flex-col items-stretch gap-1.5 font-normal tracking-normal normal-case select-auto">
            {(label || aside) && (
                <span className="flex items-center justify-between text-sm text-ink-300">
                    {label}
                    {aside}
                </span>
            )}
            <Textarea
                aria-invalid={error ? true : undefined}
                className={cn(
                    "field-sizing-fixed border-ink-800 bg-ink-950 p-3 text-sm text-ink-100 placeholder:text-ink-600 focus-visible:border-primary md:text-sm",
                    error && "border-rose-700",
                    className,
                )}
                onChange={(e) => onChange(e.target.value)}
                {...props}
            />
            {error && <span className="text-xs text-rose-400">{error}</span>}
        </Label>
    );
};
