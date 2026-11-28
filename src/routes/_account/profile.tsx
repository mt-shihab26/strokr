import { createFileRoute } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

import { Keyboard } from "@/components/screens/account/profile/keyboard";
import { Stat } from "@/components/screens/account/profile/stat";

export const Route = createFileRoute("/_account/profile")({
    head: () => ({ meta: [{ title: "Profile — strokr" }] }),
    component: Profile,
});

const activity = Array.from({ length: 26 * 7 }, (_, index) =>
    Math.max(0, Math.round(Math.sin(index * 0.37) * 3 + Math.cos(index * 0.11) * 2)),
);

const activityLevels = [
    "bg-ink-900",
    "bg-primary/25",
    "bg-primary/50",
    "bg-primary/75",
    "bg-primary",
];

const level = (count: number) => activityLevels[Math.min(count, 4)];

const weekDays = ["M", "T", "W", "T", "F", "S", "S"];

const badges = ["⚡", "🎯", "🔥"];

const personalBests: { mode: string; wpm?: number; accuracy?: number; date?: string }[] = [
    { mode: "time 15", wpm: 81, accuracy: 96, date: "Nov 23" },
    { mode: "time 30", wpm: 74, accuracy: 97, date: "Nov 24" },
    { mode: "time 60", wpm: 66, accuracy: 94, date: "Nov 23" },
    { mode: "time 120" },
    { mode: "words 10", wpm: 88, accuracy: 100, date: "Nov 20" },
    { mode: "words 25", wpm: 70, accuracy: 97, date: "Nov 22" },
    { mode: "words 50", wpm: 68, accuracy: 98, date: "Nov 24" },
    { mode: "words 100" },
];

const weakKeys = { e: 0.8, r: 0.5, o: 0.45, t: 0.3, i: 0.2, n: 0.15, b: 0.6, ";": 0.1, m: 0.35 };

function Profile() {
    return (
        <div className="flex flex-col gap-10">
            <section className="flex flex-wrap items-center gap-5">
                <div className="grid size-16 place-items-center rounded-full bg-ink-800 font-mono text-xl text-ink-100">
                    SM
                </div>
                <div className="flex-1">
                    <h1 className="text-2xl font-semibold text-ink-100">shihab</h1>
                    <p className="text-sm text-ink-500">Joined Nov 2026 · 14 day streak 🔥</p>
                </div>
                <a
                    href="/profile/edit"
                    className="rounded-md border border-ink-800 px-4 py-2 text-sm text-ink-300 hover:bg-ink-900"
                >
                    Edit profile
                </a>
            </section>

            <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
                <Stat label="tests completed" value="128" hint="143 started" />
                <Stat label="time typing" value="4h 12m" />
                <Stat label="average wpm" value="67" hint="last 10: 72" />
                <Stat label="average accuracy" value="95%" hint="last 10: 96%" />
            </section>

            <section className="grid gap-4 md:grid-cols-3">
                <div className="flex items-center gap-4 rounded-2xl border border-orange-500/20 bg-orange-500/5 p-5">
                    <span className="text-4xl">🔥</span>
                    <div>
                        <p className="font-mono text-3xl font-bold text-ink-100">14</p>
                        <p className="text-xs text-ink-500">day streak · best 21</p>
                        <div className="mt-2 flex gap-1">
                            {weekDays.map((day, index) => (
                                <span
                                    key={index}
                                    className={cn(
                                        "grid size-5 place-items-center rounded text-[10px]",
                                        index < 5
                                            ? "bg-orange-500 text-ink-950"
                                            : index === 5
                                              ? "border border-dashed border-orange-500/60 text-orange-400"
                                              : "bg-ink-900 text-ink-600",
                                    )}
                                >
                                    {day}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-4 rounded-2xl border border-ink-900 bg-ink-900/40 p-5">
                    <svg viewBox="0 0 36 36" className="size-16 -rotate-90">
                        <circle
                            cx="18"
                            cy="18"
                            r="15"
                            fill="none"
                            stroke="var(--ink-800)"
                            strokeWidth="4"
                        />
                        <circle
                            pathLength="1"
                            cx="18"
                            cy="18"
                            r="15"
                            fill="none"
                            stroke="var(--primary)"
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeDasharray="0.7 1"
                        />
                    </svg>
                    <div>
                        <p className="text-sm text-ink-100">Today's goal</p>
                        <p className="font-mono text-xs text-ink-500">7 of 10 minutes</p>
                        <a
                            href="/"
                            className="mt-2 inline-block text-xs text-primary hover:underline"
                        >
                            Finish it →
                        </a>
                    </div>
                </div>
                <a
                    href="/achievements"
                    className="flex items-center gap-4 rounded-2xl border border-ink-900 bg-ink-900/40 p-5"
                >
                    <div className="flex -space-x-2">
                        {badges.map((badge) => (
                            <span
                                key={badge}
                                className="grid size-10 place-items-center rounded-full border-2 border-ink-950 bg-primary/15 text-lg"
                            >
                                {badge}
                            </span>
                        ))}
                    </div>
                    <div>
                        <p className="text-sm text-ink-100">Achievements</p>
                        <p className="text-xs text-ink-500">6 of 12 unlocked →</p>
                    </div>
                </a>
            </section>

            <section>
                <h2 className="mb-3 text-xs font-medium tracking-wider text-ink-500 uppercase">
                    Personal bests
                </h2>
                <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-ink-900 bg-ink-900 md:grid-cols-4">
                    {personalBests.map((best) => (
                        <div key={best.mode} className="bg-ink-950 p-4 text-center">
                            <p className="text-xs text-ink-500">{best.mode}</p>
                            <p
                                className={cn(
                                    "mt-1 font-mono text-3xl font-bold",
                                    best.accuracy ? "text-ink-100" : "text-ink-700",
                                )}
                            >
                                {best.wpm ?? "—"}
                            </p>
                            <p className="text-xs text-ink-600">
                                {best.accuracy
                                    ? `${best.accuracy}% · ${best.date}`
                                    : "no tests yet"}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="rounded-xl border border-ink-900 p-5">
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-sm font-medium text-ink-200">Activity</h2>
                    <span className="text-xs text-ink-500">last 6 months</span>
                </div>
                <div className="grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto">
                    {activity.map((count, index) => (
                        <span
                            key={index}
                            className={cn("size-3 rounded-sm", level(count))}
                            title={`${count} tests`}
                        />
                    ))}
                </div>
                <div className="mt-3 flex items-center justify-end gap-1 text-xs text-ink-500">
                    less
                    {activityLevels.map((color) => (
                        <span key={color} className={cn("size-3 rounded-sm", color)} />
                    ))}
                    more
                </div>
            </section>

            <section className="rounded-xl border border-ink-900 p-5">
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-sm font-medium text-ink-200">Weak keys</h2>
                    <a href="/practice" className="text-xs text-ink-500 hover:text-primary">
                        Practice these →
                    </a>
                </div>
                <Keyboard heat={weakKeys} />
                <p className="mt-4 text-center text-xs text-ink-600">
                    Redder keys are missed more often.
                </p>
            </section>
        </div>
    );
}
