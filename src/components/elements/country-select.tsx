import type { ComponentProps, ReactNode } from "react";

import { countries } from "@/lib/countries";

import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

export const CountrySelect = ({
    label = "Country",
    error,
    ...props
}: ComponentProps<typeof NativeSelect> & {
    label?: ReactNode;
    error?: ReactNode;
}) => {
    return (
        <Label className="flex-col items-stretch gap-1.5 font-normal tracking-normal normal-case select-auto">
            <span className="text-sm text-ink-300">{label}</span>
            <NativeSelect
                aria-invalid={error ? true : undefined}
                className="w-full [&>select]:rounded-lg [&>select]:border-ink-800 [&>select]:bg-ink-950 [&>select]:px-3 [&>select]:text-ink-100 [&>select]:focus-visible:border-primary [&>svg]:right-3"
                {...props}
            >
                <NativeSelectOption value="">Not set</NativeSelectOption>
                {countries.map((country) => (
                    <NativeSelectOption key={country} value={country}>
                        {country}
                    </NativeSelectOption>
                ))}
            </NativeSelect>
            {error && <span className="text-xs text-rose-400">{error}</span>}
        </Label>
    );
};
