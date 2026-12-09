import type { TUser } from "@/types/models";
import type { ReactNode } from "react";

import { cn, formatMonthYear, getInitials, getPublicFile } from "@/lib/utils";
import { routes } from "@/lib/routes";

import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@/components/ui/avatar";
import { Link } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Keyboard } from "@/components/screens/account/profile/index/keyboard";
import { ProgressRing } from "@/components/screens/account/profile/index/progress-ring";
import { Stat } from "@/components/screens/account/profile/index/stat";
import { SiteLayout } from "@/components/layouts/site-layout";
import { RootLayout } from "@/components/layouts/root-layout";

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

const Profile = ({ user }: { user: TUser }) => {
    return (
        <SiteLayout title="Profile">
            <div className="flex flex-col gap-10">
                <section className="flex flex-wrap items-center gap-5">
                    <Avatar className="size-16 after:hidden">
                        {user?.avatar && (
                            <AvatarImage src={getPublicFile(user.avatar)} alt={user.username} />
                        )}
                        <AvatarFallback className="bg-ink-800 font-mono text-xl text-ink-100">
                            {getInitials(user?.username)}
                        </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <h1 className="text-2xl font-semibold text-ink-100">{user.username}</h1>
                        <p className="text-sm text-ink-500">
                            Joined {formatMonthYear(user.created_at)} · 14 day streak 🔥
                        </p>
                    </div>
                    <Button
                        variant="outline"
                        size="sm"
                        nativeButton={false}
                        render={<Link href={routes.profile_edit} />}
                        className="border-ink-800 text-sm font-normal tracking-normal text-ink-300 normal-case hover:bg-ink-900"
                    >
                        Edit profile
                    </Button>
                </section>

                <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
                    <Stat label="tests completed" value="128" hint="143 started" />
                    <Stat label="time typing" value="4h 12m" />
                    <Stat label="average wpm" value="67" hint="last 10: 72" />
                    <Stat label="average accuracy" value="95%" hint="last 10: 96%" />
                </section>

                <section className="grid gap-4 md:grid-cols-3">
                    <Card className="flex-row items-center gap-4 border border-orange-500/20 bg-orange-500/5 p-5 ring-0">
                        <span className="text-4xl">🔥</span>
                        <div>
                            <p className="font-mono text-3xl font-bold text-ink-100">14</p>
                            <p className="text-xs text-ink-500">day streak · best 21</p>
                            <div className="mt-2 flex gap-1">
                                {weekDays.map((day, index) => (
                                    <span
                                        key={index}
                                        className={cn(
                                            "grid size-5 place-items-center text-[10px]",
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
                    </Card>
                    <Card className="flex-row items-center gap-4 border border-ink-900 bg-ink-900/40 p-5 ring-0">
                        <ProgressRing value={0.7} className="size-16" />
                        <div>
                            <p className="text-sm text-ink-100">Today's goal</p>
                            <p className="font-mono text-xs text-ink-500">7 of 10 minutes</p>
                            <Button
                                variant="link"
                                size="xs"
                                nativeButton={false}
                                render={<Link href={routes.home} />}
                                className="mt-2 h-auto px-0 text-xs font-normal tracking-normal normal-case no-underline hover:underline"
                            >
                                Finish it →
                            </Button>
                        </div>
                    </Card>
                    <Link href={"/achievements" as string} className="group">
                        <Card className="h-full flex-row items-center gap-4 border border-ink-900 bg-ink-900/40 p-5 ring-0 group-hover:border-ink-800">
                            <AvatarGroup className="*:data-[slot=avatar]:ring-ink-950">
                                {badges.map((badge) => (
                                    <Avatar key={badge} size="lg" className="after:hidden">
                                        <AvatarFallback className="bg-primary/15 text-lg">
                                            {badge}
                                        </AvatarFallback>
                                    </Avatar>
                                ))}
                            </AvatarGroup>
                            <div>
                                <p className="text-sm text-ink-100">Achievements</p>
                                <p className="text-xs text-ink-500">6 of 12 unlocked →</p>
                            </div>
                        </Card>
                    </Link>
                </section>

                <section>
                    <h2 className="mb-3 text-xs font-medium tracking-wider text-ink-500 uppercase">
                        Personal bests
                    </h2>
                    <div className="grid grid-cols-2 gap-px overflow-hidden border border-ink-900 bg-ink-900 md:grid-cols-4">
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

                <Card size="sm" className="border border-ink-900 bg-transparent shadow-none ring-0">
                    <CardHeader>
                        <CardTitle className="font-sans text-sm font-medium tracking-normal text-ink-200 normal-case">
                            Activity
                        </CardTitle>
                        <CardAction className="text-xs text-ink-500">last 6 months</CardAction>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto">
                            {activity.map((count, index) => (
                                <span
                                    key={index}
                                    className={cn("size-3", level(count))}
                                    title={`${count} tests`}
                                />
                            ))}
                        </div>
                        <div className="mt-3 flex items-center justify-end gap-1 text-xs text-ink-500">
                            less
                            {activityLevels.map((color) => (
                                <span key={color} className={cn("size-3", color)} />
                            ))}
                            more
                        </div>
                    </CardContent>
                </Card>

                <Card size="sm" className="border border-ink-900 bg-transparent shadow-none ring-0">
                    <CardHeader>
                        <CardTitle className="font-sans text-sm font-medium tracking-normal text-ink-200 normal-case">
                            Weak keys
                        </CardTitle>
                        <CardAction>
                            <Button
                                variant="link"
                                size="xs"
                                nativeButton={false}
                                render={<Link href={"/practice" as string} />}
                                className="h-auto px-0 text-xs font-normal tracking-normal text-ink-500 normal-case no-underline hover:text-primary hover:no-underline"
                            >
                                Practice these →
                            </Button>
                        </CardAction>
                    </CardHeader>
                    <CardContent className="pt-2">
                        <Keyboard heat={weakKeys} />
                        <p className="mt-4 text-center text-xs text-ink-600">
                            Redder keys are missed more often.
                        </p>
                    </CardContent>
                </Card>
            </div>
        </SiteLayout>
    );
};

Profile.layout = (page: ReactNode) => <RootLayout>{page}</RootLayout>;

export default Profile;
