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

import { useRouteContext } from "@tanstack/react-router";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/elements/field";
import { CheckIcon } from "@/components/icons/check-icon";

export const Profile = () => {
    const { user } = useRouteContext({ from: "/_account/profile/edit" });

    return (
        <Card
            id="profile"
            className="scroll-mt-28 gap-0 rounded-2xl border border-ink-900 bg-ink-900/30 p-6 shadow-none ring-0"
        >
            <CardHeader className="px-0">
                <CardTitle className="font-sans text-base font-medium tracking-normal text-ink-100 normal-case">
                    Profile
                </CardTitle>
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
                            className="h-auto rounded-lg border-ink-800 px-3 py-1.5 text-sm font-normal tracking-normal text-ink-300 normal-case hover:bg-ink-900"
                        >
                            Upload photo
                        </Button>
                        <Button
                            variant="ghost"
                            size="xs"
                            className="h-auto rounded-lg border-ink-800 px-3 py-1.5 text-sm font-normal tracking-normal text-ink-300 text-ink-500 normal-case hover:bg-ink-900 hover:bg-transparent hover:text-rose-400"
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
                                    <CheckIcon className="size-3" stroke="currentColor" />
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
                    <Field label="Keyboard" placeholder="e.g. Keychron Q1, Cherry Brown" />
                    <Label className="flex-col items-stretch gap-1.5 font-normal tracking-normal normal-case select-auto">
                        <span className="text-sm text-ink-300">Country</span>
                        <NativeSelect className="w-full [&>select]:rounded-lg [&>select]:border-ink-800 [&>select]:bg-ink-950 [&>select]:px-3 [&>select]:text-ink-100 [&>select]:focus-visible:border-primary [&>svg]:right-3">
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
                    className="rounded-lg border-ink-800 text-sm font-medium font-normal tracking-normal text-ink-300 text-ink-950 normal-case hover:bg-ink-900 hover:bg-primary hover:opacity-90"
                >
                    Save changes
                </Button>
            </CardFooter>
        </Card>
    );
};
