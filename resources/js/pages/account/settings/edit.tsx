import type { ReactNode } from "react";

import { RootLayout } from "@/components/layouts/root-layout";
import { Kbd } from "@/components/ui/kbd";
import { SiteLayout } from "@/components/layouts/site-layout";

const groups = [
    {
        title: "Test",
        rows: [
            {
                label: "Default mode",
                hint: "What a new test starts with.",
                options: ["time", "words"],
                active: "time",
            },
            {
                label: "Duration",
                hint: "Seconds for time mode.",
                options: ["15", "30", "60", "120"],
                active: "30",
            },
            {
                label: "Word count",
                hint: "Words for words mode.",
                options: ["10", "25", "50", "100"],
                active: "50",
            },
            {
                label: "Language",
                hint: "Word list to draw from.",
                options: ["english", "english 1k", "code"],
                active: "english",
            },
            {
                label: "Keyboard layout",
                hint: "Matches the on-screen keyboard and drills.",
                options: ["qwerty", "dvorak", "colemak"],
                active: "qwerty",
            },
        ],
    },
    {
        title: "Behaviour",
        rows: [
            {
                label: "Stop on error",
                hint: "Block the next character until a mistake is fixed.",
                options: ["off", "letter", "word"],
                active: "off",
            },
            {
                label: "Quick restart",
                hint: "Key that restarts the test.",
                options: ["tab", "esc", "off"],
                active: "tab",
            },
            {
                label: "Live stats",
                hint: "Show wpm and accuracy while typing.",
                options: ["on", "off"],
                active: "on",
            },
            {
                label: "Focus mode",
                hint: "Hide the header and footer while a test runs. Toggle any time with f.",
                options: ["auto", "always", "off"],
                active: "auto",
            },
        ],
    },
    {
        title: "Appearance",
        rows: [
            {
                label: "Font size",
                hint: "Size of the typing text.",
                options: ["small", "medium", "large"],
                active: "medium",
            },
            {
                label: "Caret",
                hint: "Shape of the cursor.",
                options: ["line", "block", "underline"],
                active: "line",
            },
        ],
    },
    {
        title: "Goals",
        rows: [
            {
                label: "Daily goal",
                hint: "Minutes of typing that keep your streak alive.",
                options: ["off", "5m", "10m", "20m", "30m"],
                active: "10m",
            },
            {
                label: "Target speed",
                hint: "Shown as a line on your charts.",
                options: ["60", "80", "100", "120"],
                active: "80",
            },
            {
                label: "Reminder",
                hint: "A browser notification if you haven't practised today.",
                options: ["off", "18:00", "21:00"],
                active: "21:00",
            },
        ],
    },
    {
        title: "Sound",
        rows: [
            {
                label: "Key sound",
                hint: "Play a click on every keystroke.",
                options: ["off", "soft", "click", "typewriter"],
                active: "soft",
            },
            {
                label: "Error sound",
                hint: "A short tone when you hit the wrong key.",
                options: ["off", "on"],
                active: "off",
            },
            {
                label: "Volume",
                hint: "Applies to all sounds.",
                options: ["25%", "50%", "75%", "100%"],
                active: "50%",
            },
        ],
    },
];

const themes = ["system", "dark", "light", "nord", "sepia", "tokyo-night", "matrix"];

const shortcuts = [
    { keys: ["tab", "enter"], action: "Restart test" },
    { keys: ["esc"], action: "Open command menu" },
    { keys: ["ctrl", "shift", "p"], action: "Change mode" },
    { keys: ["ctrl", "h"], action: "Go to history" },
    { keys: ["ctrl", ","], action: "Open settings" },
    { keys: ["?"], action: "Show all shortcuts" },
];

const Settings = () => {
    return (
        <SiteLayout title="Settings">
            <div className="flex flex-1 flex-col gap-10 pb-16">
                <div>
                    <h1 className="text-2xl font-semibold text-ink-100">Settings</h1>
                    <p className="mt-1 text-sm text-ink-500">
                        Saved in your browser. Changes apply to the next test.
                    </p>
                </div>

                <div className="fixed right-6 bottom-6 z-40 border border-success/50 bg-ink-950 px-4 py-3 text-sm text-ink-100">
                    Settings saved
                </div>

                {groups.map((group) => (
                    <section key={group.title}>
                        <h2 className="mb-3 text-xs font-medium tracking-wider text-ink-500 uppercase">
                            {group.title}
                        </h2>
                        <div className="divide-y divide-ink-900 border border-ink-900">
                            {group.rows.map((row) => (
                                <div
                                    key={row.label}
                                    className="flex flex-wrap items-center justify-between gap-4 p-4"
                                >
                                    <div>
                                        <p className="text-sm text-ink-100">{row.label}</p>
                                        <p className="text-xs text-ink-500">{row.hint}</p>
                                    </div>
                                    <div className="flex gap-1 bg-ink-900 p-1 font-mono text-sm">
                                        {row.options.map((option) => (
                                            <button
                                                key={option}
                                                className={`px-3 py-1 ${option === row.active ? "bg-ink-800 text-primary" : "text-ink-500 hover:text-ink-200"}`}
                                            >
                                                {option}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                ))}

                <section>
                    <h2 className="mb-3 text-xs font-medium tracking-wider text-ink-500 uppercase">
                        Theme
                    </h2>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                        {themes.map((name) => (
                            <button
                                key={name}
                                data-set-theme={name}
                                className="flex flex-col gap-2 border-2 border-ink-900 p-1.5 text-left text-sm text-ink-400 hover:border-ink-700"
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
                                <span className="px-1 pb-0.5">{name}</span>
                            </button>
                        ))}
                    </div>
                </section>

                <section id="shortcuts" className="scroll-mt-28">
                    <h2 className="mb-3 text-xs font-medium tracking-wider text-ink-500 uppercase">
                        Keyboard shortcuts
                    </h2>
                    <div className="grid gap-px overflow-hidden border border-ink-900 bg-ink-900 sm:grid-cols-2">
                        {shortcuts.map(({ keys, action }) => (
                            <div
                                key={action}
                                className="flex items-center justify-between bg-ink-950 px-4 py-3 text-sm"
                            >
                                <span className="text-ink-300">{action}</span>
                                <span className="flex items-center gap-1">
                                    {keys.map((key) => (
                                        <Kbd key={key}>{key}</Kbd>
                                    ))}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="flex flex-wrap items-center justify-between gap-4 border border-rose-950 bg-rose-950/20 p-4">
                    <div>
                        <p className="text-sm text-ink-100">Clear history</p>
                        <p className="text-xs text-ink-500">
                            Deletes every saved test. This can't be undone.
                        </p>
                    </div>
                    <a
                        href="#confirm-clear-history"
                        className="border border-rose-900 px-4 py-2 text-sm text-rose-400 hover:bg-rose-950"
                    >
                        Clear history
                    </a>
                    <div
                        id="confirm-clear-history"
                        className="fixed inset-0 z-50 hidden items-center justify-center bg-black/60 p-4"
                    >
                        <div className="max-w-md border border-ink-800 bg-ink-950 p-6">
                            <h2 className="text-lg font-semibold text-ink-100">
                                Clear all history?
                            </h2>
                            <p className="mt-2 text-sm text-ink-400">
                                This deletes all 128 saved tests and resets your personal bests. It
                                can't be undone.
                            </p>
                            <div className="mt-6 flex justify-end gap-3">
                                <a href="#" className="px-4 py-2 text-sm text-ink-400">
                                    Cancel
                                </a>
                                <button className="bg-rose-900 px-4 py-2 text-sm text-rose-100">
                                    Clear history
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </SiteLayout>
    );
};

Settings.layout = (page: ReactNode) => <RootLayout>{page}</RootLayout>;

export default Settings;
