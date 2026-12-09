import type { ReactNode } from "react";

export const SettingsSection = ({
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

export const SettingRow = ({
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

export const SettingChoice = ({
    selected = false,
    children,
}: {
    selected?: boolean;
    children: ReactNode;
}) => {
    return (
        <button
            className={`px-3 py-1 ${selected ? "bg-ink-800 text-primary" : "text-ink-500 hover:text-ink-200"}`}
        >
            {children}
        </button>
    );
};

export const SettingChoices = ({ children }: { children: ReactNode }) => {
    return (
        <div className="flex gap-1 bg-ink-900 p-1 font-mono text-sm">{children}</div>
    );
};
