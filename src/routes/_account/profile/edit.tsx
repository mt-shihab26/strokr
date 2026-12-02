import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogMedia,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { createFileRoute, Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { accessPrivate } from "@/lib/access";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { GitHubIcon } from "@/components/icons/github-icon";
import { Profile } from "@/components/screens/account/profile/edit/profile";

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

export const Route = createFileRoute("/_account/profile/edit")({
    beforeLoad: accessPrivate,
    head: () => ({ meta: [{ title: "Edit profile — strokr" }] }),
    component: ProfileEdit,
});

function ProfileEdit() {
    return (
        <>
            <div>
                <Link to="/profile" className="text-sm text-ink-500 hover:text-ink-200">
                    ← Back to profile
                </Link>
                <h1 className="mt-2 text-2xl font-semibold text-ink-100">Edit profile</h1>
            </div>
            <div className="grid items-start gap-8 lg:grid-cols-[12rem_1fr]">
                <nav className="flex gap-1 overflow-x-auto lg:sticky lg:top-28 lg:flex-col">
                    {sections.map(([id, label], i) => (
                        <Button
                            key={id}
                            variant="ghost"
                            size="sm"
                            nativeButton={false}
                            render={<a href={`#${id}`} />}
                            className={cn(
                                "font-normal tracking-normal normal-case",
                                "h-auto justify-start rounded-lg px-3 py-2 text-sm",
                                i === 0
                                    ? "bg-ink-900 text-ink-100"
                                    : id === "danger"
                                      ? "text-rose-400/80 hover:bg-rose-500/10 hover:text-rose-400/80"
                                      : "text-ink-500 hover:bg-ink-900 hover:text-ink-200",
                            )}
                        >
                            {label}
                        </Button>
                    ))}
                </nav>
                <div className="flex flex-col gap-6">
                    <Profile />

                    <Card
                        id="account"
                        className="scroll-mt-28 gap-0 rounded-2xl border border-ink-900 bg-ink-900/30 p-6 shadow-none ring-0"
                    >
                        <CardHeader className="px-0">
                            <CardTitle className="font-sans text-base font-medium tracking-normal text-ink-100 normal-case">
                                Account
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="mt-6 divide-y divide-ink-900 px-0">
                            {accountRows.map(([label, value, action]) => (
                                <div
                                    key={label}
                                    className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
                                >
                                    <div>
                                        <p className="text-sm text-ink-100">{label}</p>
                                        <p className="text-xs text-ink-500">{value}</p>
                                    </div>
                                    <Button
                                        variant="outline"
                                        size="xs"
                                        className="h-auto rounded-lg border-ink-800 px-3 py-1.5 text-sm font-normal tracking-normal text-ink-300 normal-case hover:bg-ink-900"
                                    >
                                        {action}
                                    </Button>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    <Card
                        id="privacy"
                        className="scroll-mt-28 gap-0 rounded-2xl border border-ink-900 bg-ink-900/30 p-6 shadow-none ring-0"
                    >
                        <CardHeader className="px-0">
                            <CardTitle className="font-sans text-base font-medium tracking-normal text-ink-100 normal-case">
                                Privacy
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="mt-6 flex flex-col gap-4 px-0">
                            {privacyRows.map(([label, hint, on]) => (
                                <Label
                                    key={label}
                                    className="cursor-pointer justify-between gap-4 font-normal tracking-normal normal-case select-auto"
                                >
                                    <span>
                                        <span className="block text-sm text-ink-100">{label}</span>
                                        <span className="block text-xs text-ink-500">{hint}</span>
                                    </span>
                                    <Switch
                                        defaultChecked={on}
                                        className="h-5 w-9 rounded-full data-checked:border-primary data-checked:bg-primary data-unchecked:border-ink-800 data-unchecked:bg-ink-800 [&>span]:rounded-full"
                                    />
                                </Label>
                            ))}
                        </CardContent>
                    </Card>

                    <Card
                        id="connections"
                        className="scroll-mt-28 gap-0 rounded-2xl border border-ink-900 bg-ink-900/30 p-6 shadow-none ring-0"
                    >
                        <CardHeader className="px-0">
                            <CardTitle className="font-sans text-base font-medium tracking-normal text-ink-100 normal-case">
                                Connections
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="mt-6 flex items-center justify-between gap-4 px-0">
                            <div className="flex items-center gap-3">
                                <span className="grid size-9 place-items-center rounded-lg bg-ink-800 text-ink-100">
                                    <GitHubIcon
                                        className="size-4"
                                        fill="currentColor"
                                        aria-hidden="true"
                                    />
                                </span>
                                <div>
                                    <p className="text-sm text-ink-100">GitHub</p>
                                    <p className="text-xs text-ink-500">
                                        Connected as @mt-shihab26
                                    </p>
                                </div>
                            </div>
                            <Button
                                variant="outline"
                                size="xs"
                                className="h-auto rounded-lg border-ink-800 px-3 py-1.5 text-sm font-normal tracking-normal text-ink-300 normal-case hover:bg-ink-900"
                            >
                                Disconnect
                            </Button>
                        </CardContent>
                    </Card>

                    <Card
                        id="danger"
                        className="scroll-mt-28 gap-0 rounded-2xl border border-ink-900 border-rose-500/20 bg-ink-900/30 bg-rose-500/5 p-6 shadow-none ring-0"
                    >
                        <CardHeader className="px-0">
                            <CardTitle className="font-sans text-base font-medium tracking-normal text-ink-100 text-rose-300 normal-case">
                                Delete account
                            </CardTitle>
                            <CardDescription className="text-sm text-ink-400">
                                Permanently deletes your profile, history and leaderboard entries.
                                This can't be undone.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="mt-5 flex flex-wrap gap-2 px-0">
                            <Button
                                variant="outline"
                                size="sm"
                                className="rounded-lg border-ink-800 text-sm font-normal tracking-normal text-ink-300 normal-case hover:bg-ink-900"
                            >
                                Export my data
                            </Button>
                            <AlertDialog>
                                <AlertDialogTrigger
                                    render={
                                        <Button
                                            size="sm"
                                            className={cn(
                                                "font-normal tracking-normal normal-case",
                                                "rounded-lg bg-rose-600 text-sm font-medium text-white hover:bg-rose-500",
                                            )}
                                        />
                                    }
                                >
                                    Delete account
                                </AlertDialogTrigger>
                                <AlertDialogContent className="rounded-2xl border border-ink-800 bg-ink-900 shadow-2xl ring-0">
                                    <AlertDialogHeader>
                                        <AlertDialogMedia className="size-10 rounded-full bg-rose-500/15 text-rose-400">
                                            !
                                        </AlertDialogMedia>
                                        <AlertDialogTitle className="font-sans text-base font-medium tracking-normal text-ink-100 normal-case">
                                            Delete your account?
                                        </AlertDialogTitle>
                                        <AlertDialogDescription className="text-sm text-ink-400">
                                            Your profile, 128 tests, achievements and leaderboard
                                            entries will be removed for good.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <Label className="flex-col items-stretch gap-1.5 text-sm font-normal tracking-normal text-ink-400 normal-case select-auto">
                                        <span>
                                            Type{" "}
                                            <span className="font-mono text-ink-100">shihab</span>{" "}
                                            to confirm
                                        </span>
                                        <Input
                                            autoComplete="off"
                                            className={cn(
                                                "h-10 rounded-lg border-ink-800 bg-ink-950 px-3 py-0 text-sm text-ink-100 placeholder:text-ink-600 focus-visible:border-primary md:text-sm",
                                                "font-mono focus-visible:border-rose-500",
                                            )}
                                        />
                                    </Label>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel
                                            size="sm"
                                            className={cn(
                                                "font-normal tracking-normal normal-case rounded-lg border-ink-800 text-sm text-ink-300 hover:bg-ink-900",
                                                "hover:bg-ink-800",
                                            )}
                                        >
                                            Cancel
                                        </AlertDialogCancel>
                                        <Button
                                            size="sm"
                                            className={cn(
                                                "font-normal tracking-normal normal-case",
                                                "rounded-lg bg-rose-600 text-sm font-medium text-white hover:bg-rose-500",
                                            )}
                                        >
                                            Delete account
                                        </Button>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}
