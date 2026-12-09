import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const ProgressRing = ({
    value,
    className,
    ...props
}: ComponentProps<"svg"> & { value: number }) => {
    return (
        <svg viewBox="0 0 36 36" className={cn("-rotate-90", className)} {...props}>
            <circle cx="18" cy="18" r="15" fill="none" stroke="var(--ink-800)" strokeWidth="4" />
            <circle
                pathLength="1"
                cx="18"
                cy="18"
                r="15"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={`${value} 1`}
            />
        </svg>
    );
};
