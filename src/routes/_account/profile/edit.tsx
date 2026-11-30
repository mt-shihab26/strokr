import { createFileRoute } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

const sections = [
    ["profile", "Profile"],
    ["account", "Account"],
    ["privacy", "Privacy"],
    ["connections", "Connections"],
    ["danger", "Delete account"],
];

const accountRows = [
    ["Email", "shihab@example.com · verified", "Change"],
    ["Password", "Last changed 3 months ago", "Update"],
    ["Two-factor authentication", "Not set up", "Enable"],
];

const privacyRows: [string, string, boolean][] = [
    ["Show me on the leaderboard", "Your best scores appear in public rankings.", true],
    ["Public profile", "Anyone with the link can see your stats.", true],
    ["Show typing history", "Let others see your past tests, not just your bests.", false],
];

const card = "rounded-2xl border border-ink-900 bg-ink-900/30 p-6";
const input =
    "h-10 rounded-lg border border-ink-800 bg-ink-950 px-3 text-sm text-ink-100 outline-none placeholder:text-ink-600 focus:border-primary";

export const Route = createFileRoute("/_account/profile/edit")({
    head: () => ({ meta: [{ title: "Edit profile — strokr" }] }),
    component: ProfileEdit,
});

function ProfileEdit() {
    return (
        <>
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <a href="/profile" className="text-sm text-ink-500 hover:text-ink-200">
                        ← Back to profile
                    </a>
                    <h1 className="mt-2 text-2xl font-semibold text-ink-100">Edit profile</h1>
                </div>
                <div className="flex gap-2">
                    <a
                        href="/profile"
                        className="rounded-lg border border-ink-800 px-4 py-2 text-sm text-ink-300 hover:bg-ink-900"
                    >
                        Cancel
                    </a>
                    <button className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-ink-950 hover:opacity-90">
                        Save changes
                    </button>
                </div>
            </div>
            <div className="grid items-start gap-8 lg:grid-cols-[12rem_1fr]">
                <nav className="flex gap-1 overflow-x-auto lg:sticky lg:top-28 lg:flex-col">
                    {sections.map(([id, label], i) => (
                        <a
                            key={id}
                            href={`#${id}`}
                            className={cn(
                                "rounded-lg px-3 py-2 text-sm whitespace-nowrap",
                                i === 0
                                    ? "bg-ink-900 text-ink-100"
                                    : id === "danger"
                                      ? "text-rose-400/80 hover:bg-rose-500/10"
                                      : "text-ink-500 hover:bg-ink-900 hover:text-ink-200",
                            )}
                        >
                            {label}
                        </a>
                    ))}
                </nav>
                <div className="flex flex-col gap-6">
                    <section id="profile" className={cn(card, "scroll-mt-28")}>
                        <h2 className="text-base font-medium text-ink-100">Profile</h2>
                        <p className="mt-1 text-sm text-ink-500">
                            This is what other people see on the leaderboard.
                        </p>
                        <div className="mt-6 flex flex-wrap items-center gap-5">
                            <div className="group relative">
                                <span className="grid size-20 place-items-center rounded-full bg-linear-to-br from-primary/80 to-ink-700 font-mono text-2xl font-bold text-ink-950">
                                    SM
                                </span>
                                <button className="absolute inset-0 grid place-items-center rounded-full bg-ink-950/70 text-xs text-ink-100 opacity-0 group-hover:opacity-100">
                                    Change
                                </button>
                            </div>
                            <div className="flex gap-2">
                                <button className="rounded-lg border border-ink-800 px-3 py-1.5 text-sm text-ink-300 hover:bg-ink-900">
                                    Upload photo
                                </button>
                                <button className="rounded-lg px-3 py-1.5 text-sm text-ink-500 hover:text-rose-400">
                                    Remove
                                </button>
                            </div>
                        </div>
                        <div className="mt-6 grid gap-4 sm:grid-cols-2">
                            <label className="flex flex-col gap-1.5">
                                <span className="text-sm text-ink-300">Display name</span>
                                <input className={input} defaultValue="Shihab" />
                            </label>
                            <label className="flex flex-col gap-1.5">
                                <span className="text-sm text-ink-300">Username</span>
                                <span className="flex items-center rounded-lg border border-ink-800 bg-ink-950 focus-within:border-primary">
                                    <span className="pl-3 text-sm text-ink-600">strokr.app/</span>
                                    <input
                                        className="h-10 flex-1 bg-transparent pr-3 text-sm text-ink-100 outline-none"
                                        defaultValue="shihab"
                                    />
                                    <span className="pr-3 text-xs text-emerald-400">
                                        ✓ available
                                    </span>
                                </span>
                            </label>
                            <label className="flex flex-col gap-1.5 sm:col-span-2">
                                <span className="flex justify-between text-sm text-ink-300">
                                    Bio <span className="text-xs text-ink-600">42 / 160</span>
                                </span>
                                <textarea
                                    rows={3}
                                    className="resize-none rounded-lg border border-ink-800 bg-ink-950 p-3 text-sm text-ink-100 outline-none focus:border-primary"
                                    defaultValue="Learning to touch type. Aiming for 100 wpm."
                                />
                            </label>
                            <label className="flex flex-col gap-1.5">
                                <span className="text-sm text-ink-300">Keyboard</span>
                                <input
                                    className={input}
                                    placeholder="e.g. Keychron Q1, Cherry Brown"
                                />
                            </label>
                            <label className="flex flex-col gap-1.5">
                                <span className="text-sm text-ink-300">Country</span>
                                <select className={input}>
                                    <option>Bangladesh</option>
                                    <option>India</option>
                                    <option>United States</option>
                                </select>
                            </label>
                        </div>
                    </section>

                    <section id="account" className={cn(card, "scroll-mt-28")}>
                        <h2 className="text-base font-medium text-ink-100">Account</h2>
                        <div className="mt-6 divide-y divide-ink-900">
                            {accountRows.map(([label, value, action]) => (
                                <div
                                    key={label}
                                    className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
                                >
                                    <div>
                                        <p className="text-sm text-ink-100">{label}</p>
                                        <p className="text-xs text-ink-500">{value}</p>
                                    </div>
                                    <button className="rounded-lg border border-ink-800 px-3 py-1.5 text-sm text-ink-300 hover:bg-ink-900">
                                        {action}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section id="privacy" className={cn(card, "scroll-mt-28")}>
                        <h2 className="text-base font-medium text-ink-100">Privacy</h2>
                        <div className="mt-6 flex flex-col gap-4">
                            {privacyRows.map(([label, hint, on]) => (
                                <label
                                    key={label}
                                    className="flex cursor-pointer items-center justify-between gap-4"
                                >
                                    <span>
                                        <span className="block text-sm text-ink-100">{label}</span>
                                        <span className="block text-xs text-ink-500">{hint}</span>
                                    </span>
                                    <span
                                        className={cn(
                                            "relative inline-flex h-5 w-9 shrink-0 rounded-full",
                                            on ? "bg-primary" : "bg-ink-800",
                                        )}
                                    >
                                        <span
                                            className={cn(
                                                "absolute top-0.5 size-4 rounded-full bg-ink-950 shadow",
                                                on ? "left-4.5" : "left-0.5",
                                            )}
                                        />
                                    </span>
                                </label>
                            ))}
                        </div>
                    </section>

                    <section id="connections" className={cn(card, "scroll-mt-28")}>
                        <h2 className="text-base font-medium text-ink-100">Connections</h2>
                        <div className="mt-6 flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <span className="grid size-9 place-items-center rounded-lg bg-ink-800 text-ink-100">
                                    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
                                        <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
                                    </svg>
                                </span>
                                <div>
                                    <p className="text-sm text-ink-100">GitHub</p>
                                    <p className="text-xs text-ink-500">
                                        Connected as @mt-shihab26
                                    </p>
                                </div>
                            </div>
                            <button className="rounded-lg border border-ink-800 px-3 py-1.5 text-sm text-ink-300 hover:bg-ink-900">
                                Disconnect
                            </button>
                        </div>
                    </section>

                    <section
                        id="danger"
                        className="scroll-mt-28 rounded-2xl border border-rose-500/20 bg-rose-500/5 p-6"
                    >
                        <h2 className="text-base font-medium text-rose-300">Delete account</h2>
                        <p className="mt-1 text-sm text-ink-400">
                            Permanently deletes your profile, history and leaderboard entries. This
                            can't be undone.
                        </p>
                        <div className="mt-5 flex flex-wrap gap-2">
                            <button className="rounded-lg border border-ink-800 px-4 py-2 text-sm text-ink-300 hover:bg-ink-900">
                                Export my data
                            </button>
                            <a
                                href="#confirm-delete-account"
                                className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-500"
                            >
                                Delete account
                            </a>
                            <div
                                id="confirm-delete-account"
                                role="alertdialog"
                                aria-labelledby="confirm-delete-account-title"
                                className="fixed inset-0 z-50 hidden items-center justify-center bg-ink-950/80 p-4 backdrop-blur-sm target:flex"
                            >
                                <a href="#" className="absolute inset-0" aria-label="Cancel" />
                                <div className="relative w-full max-w-md rounded-2xl border border-ink-800 bg-ink-900 p-6 shadow-2xl">
                                    <div className="flex gap-4">
                                        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-rose-500/15 text-rose-400">
                                            !
                                        </span>
                                        <div>
                                            <h2
                                                id="confirm-delete-account-title"
                                                className="font-medium text-ink-100"
                                            >
                                                Delete your account?
                                            </h2>
                                            <p className="mt-1 text-sm text-ink-400">
                                                Your profile, 128 tests, achievements and
                                                leaderboard entries will be removed for good.
                                            </p>
                                        </div>
                                    </div>
                                    <label className="mt-5 flex flex-col gap-1.5 text-sm text-ink-400">
                                        <span>
                                            Type{" "}
                                            <span className="font-mono text-ink-100">shihab</span>{" "}
                                            to confirm
                                        </span>
                                        <input
                                            className="h-10 rounded-lg border border-ink-800 bg-ink-950 px-3 font-mono text-sm text-ink-100 outline-none focus:border-rose-500"
                                            autoComplete="off"
                                        />
                                    </label>
                                    <div className="mt-6 flex justify-end gap-2">
                                        <a
                                            href="#"
                                            className="rounded-lg border border-ink-800 px-4 py-2 text-sm text-ink-300 hover:bg-ink-800"
                                        >
                                            Cancel
                                        </a>
                                        <button className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-500">
                                            Delete account
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
}
