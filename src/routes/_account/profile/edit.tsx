import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
    InputGroupText,
} from "@/components/ui/input-group";

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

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

import { createFileRoute } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/elements/field";
import { CheckIcon } from "@/components/icons/check-icon";
import { GitHubIcon } from "@/components/icons/github-icon";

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
    head: () => ({ meta: [{ title: "Edit profile — strokr" }] }),
    component: ProfileEdit,
});

function ProfileEdit() {
    return (
        <>
            <div>
                <a href="/profile" className="text-sm text-ink-500 hover:text-ink-200">
                    ← Back to profile
                </a>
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
                    <Card id="profile" className="scroll-mt-28 gap-0 rounded-2xl border border-ink-900 bg-ink-900/30 p-6 shadow-none ring-0">
                        <CardHeader className="px-0">
                            <CardTitle className="font-sans text-base font-medium tracking-normal text-ink-100 normal-case">Profile</CardTitle>
                            <CardDescription className="text-sm text-ink-500">
                                This is what other people see on the leaderboard.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="px-0">
                            <div className="mt-6 flex flex-wrap items-center gap-5">
                                <div className="group relative">
                                    <Avatar className="size-20 after:hidden">
                                        <AvatarFallback className="bg-linear-to-br from-primary/80 to-ink-700 font-mono text-2xl font-bold text-ink-950">
                                            SM
                                        </AvatarFallback>
                                    </Avatar>
                                    <button className="absolute inset-0 grid place-items-center rounded-full bg-ink-950/70 text-xs text-ink-100 opacity-0 group-hover:opacity-100">
                                        Change
                                    </button>
                                </div>
                                <div className="flex gap-2">
                                    <Button
                                        variant="outline"
                                        size="xs"
                                        className="font-normal tracking-normal normal-case rounded-lg border-ink-800 text-sm text-ink-300 hover:bg-ink-900 h-auto px-3 py-1.5"
                                    >
                                        Upload photo
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="xs"
                                        className={cn(
                                            "font-normal tracking-normal normal-case",
                                            "h-auto rounded-lg px-3 py-1.5 text-sm text-ink-500 hover:bg-transparent hover:text-rose-400",
                                        )}
                                    >
                                        Remove
                                    </Button>
                                </div>
                            </div>
                            <div className="mt-6 grid gap-4 sm:grid-cols-2">
                                <Field label="Display name" defaultValue="Shihab" />
                                <Label className="flex-col items-stretch gap-1.5 font-normal tracking-normal normal-case select-auto">
                                    <span className="text-sm text-ink-300">Username</span>
                                    <InputGroup className="rounded-lg border-ink-800 bg-ink-950 has-[[data-slot=input-group-control]:focus-visible]:border-primary">
                                        <InputGroupAddon className="pl-3">
                                            <InputGroupText className="text-ink-600">
                                                strokr.app/
                                            </InputGroupText>
                                        </InputGroupAddon>
                                        <InputGroupInput
                                            className="pr-3 text-sm text-ink-100 md:text-sm"
                                            defaultValue="shihab"
                                        />
                                        <InputGroupAddon align="inline-end" className="pr-3">
                                            <InputGroupText className="text-xs text-emerald-400">
                                                <CheckIcon
                                                    className="size-3"
                                                    stroke="currentColor"
                                                />
                                                available
                                            </InputGroupText>
                                        </InputGroupAddon>
                                    </InputGroup>
                                </Label>
                                <Label className="flex-col items-stretch gap-1.5 font-normal tracking-normal normal-case select-auto sm:col-span-2">
                                    <span className="flex justify-between text-sm text-ink-300">
                                        Bio <span className="text-xs text-ink-600">42 / 160</span>
                                    </span>
                                    <Textarea
                                        rows={3}
                                        className="field-sizing-fixed rounded-lg border-ink-800 bg-ink-950 p-3 text-sm text-ink-100 focus-visible:border-primary md:text-sm"
                                        defaultValue="Learning to touch type. Aiming for 100 wpm."
                                    />
                                </Label>
                                <Field
                                    label="Keyboard"
                                    placeholder="e.g. Keychron Q1, Cherry Brown"
                                />
                                <Label className="flex-col items-stretch gap-1.5 font-normal tracking-normal normal-case select-auto">
                                    <span className="text-sm text-ink-300">Country</span>
                                    <NativeSelect
                                        className={cn(
                                            "w-full [&>select]:rounded-lg [&>select]:border-ink-800 [&>select]:bg-ink-950 [&>select]:px-3 [&>select]:text-ink-100 [&>select]:focus-visible:border-primary [&>svg]:right-3",
                                        )}
                                    >
                                        <NativeSelectOption>Bangladesh</NativeSelectOption>
                                        <NativeSelectOption>India</NativeSelectOption>
                                        <NativeSelectOption>United States</NativeSelectOption>
                                    </NativeSelect>
                                </Label>
                            </div>
                        </CardContent>
                        <CardFooter className="mt-6 gap-2 px-0">
                            <Button
                                size="sm"
                                className={cn(
                                    "font-normal tracking-normal normal-case",
                                    "rounded-lg text-sm font-medium text-ink-950 hover:bg-primary hover:opacity-90",
                                )}
                            >
                                Save changes
                            </Button>
                        </CardFooter>
                    </Card>

                    <Card id="account" className="scroll-mt-28 gap-0 rounded-2xl border border-ink-900 bg-ink-900/30 p-6 shadow-none ring-0">
                        <CardHeader className="px-0">
                            <CardTitle className="font-sans text-base font-medium tracking-normal text-ink-100 normal-case">Account</CardTitle>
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
                                        className="font-normal tracking-normal normal-case rounded-lg border-ink-800 text-sm text-ink-300 hover:bg-ink-900 h-auto px-3 py-1.5"
                                    >
                                        {action}
                                    </Button>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    <Card id="privacy" className="scroll-mt-28 gap-0 rounded-2xl border border-ink-900 bg-ink-900/30 p-6 shadow-none ring-0">
                        <CardHeader className="px-0">
                            <CardTitle className="font-sans text-base font-medium tracking-normal text-ink-100 normal-case">Privacy</CardTitle>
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

                    <Card id="connections" className="scroll-mt-28 gap-0 rounded-2xl border border-ink-900 bg-ink-900/30 p-6 shadow-none ring-0">
                        <CardHeader className="px-0">
                            <CardTitle className="font-sans text-base font-medium tracking-normal text-ink-100 normal-case">Connections</CardTitle>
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
                                className="font-normal tracking-normal normal-case rounded-lg border-ink-800 text-sm text-ink-300 hover:bg-ink-900 h-auto px-3 py-1.5"
                            >
                                Disconnect
                            </Button>
                        </CardContent>
                    </Card>

                    <Card
                        id="danger"
                        className="scroll-mt-28 gap-0 rounded-2xl border border-ink-900 bg-ink-900/30 p-6 shadow-none ring-0 border-rose-500/20 bg-rose-500/5"
                    >
                        <CardHeader className="px-0">
                            <CardTitle className="font-sans text-base font-medium tracking-normal text-ink-100 normal-case text-rose-300">
                                Delete account
                            </CardTitle>
                            <CardDescription className="text-sm text-ink-400">
                                Permanently deletes your profile, history and leaderboard entries.
                                This can't be undone.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="mt-5 flex flex-wrap gap-2 px-0">
                            <Button variant="outline" size="sm" className="font-normal tracking-normal normal-case rounded-lg border-ink-800 text-sm text-ink-300 hover:bg-ink-900">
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
                                    <Label className="flex-col items-stretch gap-1.5 font-normal tracking-normal normal-case select-auto text-sm text-ink-400">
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
