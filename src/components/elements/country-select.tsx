import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
} from "@/components/ui/combobox";

import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { getCountryName, sortedCountries } from "@/lib/countries";

import { Label } from "@/components/ui/label";

export const CountrySelect = ({
    label = "Country",
    name,
    value,
    onChange,
    error,
}: {
    label?: ReactNode;
    name?: string;
    value: string;
    onChange: (value: string) => void;
    error?: ReactNode;
}) => {
    return (
        <Label className="flex-col items-stretch gap-1.5 font-normal tracking-normal normal-case select-auto">
            <span className="text-sm text-ink-300">{label}</span>
            <Combobox
                name={name}
                items={sortedCountries}
                value={value || null}
                onValueChange={(code) => onChange(code ?? "")}
                itemToStringLabel={getCountryName}
                autoHighlight
            >
                <ComboboxInput
                    placeholder="Search countries"
                    showClear={!!value}
                    aria-invalid={error ? true : undefined}
                    className={cn(
                        "h-10 w-full rounded-lg border-ink-800 bg-ink-950 px-1 text-sm text-ink-100 has-[[data-slot=input-group-control]:focus-visible]:border-primary [&_input]:text-sm [&_input]:text-ink-100 [&_input]:placeholder:text-ink-600",
                        error && "border-rose-700",
                    )}
                />
                <ComboboxContent className="rounded-lg border border-ink-800 bg-ink-950 text-ink-100">
                    <ComboboxEmpty>No countries found.</ComboboxEmpty>
                    <ComboboxList>
                        {(code: string) => (
                            <ComboboxItem
                                key={code}
                                value={code}
                                className="rounded-md data-highlighted:bg-ink-900 data-highlighted:text-ink-100"
                            >
                                {getCountryName(code)}
                            </ComboboxItem>
                        )}
                    </ComboboxList>
                </ComboboxContent>
            </Combobox>
            {error && <span className="text-xs text-rose-400">{error}</span>}
        </Label>
    );
};
