import { useEffect, useState } from "react";
import { applyTheme, getTheme, setTheme, themes } from "@/lib/themes";

import { Section } from "./primitives";

const ThemeCard = ({
    name,
    label,
    selected,
    onSelect,
}: {
    name: string;
    label: string;
    selected: boolean;
    onSelect: (name: string) => void;
}) => {
    return (
        <button
            type="button"
            data-set-theme={name}
            aria-pressed={selected}
            onClick={() => onSelect(name)}
            className={`flex flex-col gap-2 border-2 p-1.5 text-left text-sm text-ink-400 hover:border-ink-700 ${selected ? "border-primary" : "border-ink-900"}`}
        >
            {name === "system" ? (
                <span className="grid h-16 grid-cols-2 overflow-hidden">
                    <span data-theme="light" className="bg-ink-950 p-2">
                        <span className="block h-1.5 w-8 bg-primary" />
                    </span>
                    <span data-theme="dark" className="bg-ink-950 p-2">
                        <span className="block h-1.5 w-8 bg-primary" />
                    </span>
                </span>
            ) : (
                <span
                    data-theme={name}
                    className="flex h-16 flex-col justify-between bg-ink-950 p-2 font-mono text-[10px]"
                >
                    <span>
                        <span className="text-ink-100">the quick </span>
                        <span className="text-rose-500">b</span>
                        <span className="text-ink-600">rown fox</span>
                    </span>
                    <span className="flex gap-1">
                        <span className="h-1.5 w-8 bg-primary" />
                        <span className="h-1.5 w-4 bg-ink-700" />
                    </span>
                </span>
            )}
            <span className="px-1 pb-0.5">{label}</span>
        </button>
    );
};

export const Theme = () => {
    const [selectedTheme, setSelectedTheme] = useState<string>("system");

    useEffect(() => {
        const currentTheme = getTheme();
        setSelectedTheme(currentTheme);
        applyTheme(currentTheme);

        const syncTheme = () => setSelectedTheme(getTheme());
        window.addEventListener("storage", syncTheme);
        return () => window.removeEventListener("storage", syncTheme);
    }, []);

    const selectTheme = (theme: string) => {
        setTheme(theme);
        setSelectedTheme(theme);
    };

    return (
        <Section title="Theme">
            <div className="grid grid-cols-2 gap-3 border-ink-900 p-4 sm:grid-cols-4 lg:grid-cols-7">
                {themes.map(({ key, label }) => (
                    <ThemeCard
                        key={key}
                        name={key}
                        label={label}
                        selected={selectedTheme === key}
                        onSelect={selectTheme}
                    />
                ))}
            </div>
        </Section>
    );
};
