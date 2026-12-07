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

import type { TUser } from "@/types/models";

import { useForm } from "@inertiajs/react";
import { cn } from "@/lib/utils";
import { routes } from "@/lib/routes";
import { env } from "@/lib/env";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Form } from "@/components/elements/form";
import { TextField } from "@/components/elements/text-field";
import { CheckIcon } from "@/components/icons/check-icon";
import { Photo } from "./photo";

const maxBioLength = 160;

export const Profile = ({ user }: { user: TUser }) => {
    const { data, setData, patch, errors, processing, recentlySuccessful } = useForm({
        username: user.username,
        bio: user.bio ?? "",
        keyboard: user.keyboard ?? "",
    });

    const handleSubmit = () => {
        patch(routes.profile, { preserveScroll: true });
    };

    return (
        <Card
            id="profile"
            className="scroll-mt-28 gap-0 border border-ink-900 bg-ink-900/30 p-6 shadow-none ring-0"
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
                <Photo user={user} />
            </CardContent>
            <Form onSubmit={handleSubmit}>
                <CardContent className="px-0">
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        <Label className="flex-col items-stretch gap-1.5 font-normal tracking-normal normal-case select-auto">
                            <span className="text-sm text-ink-300">Username</span>
                            <InputGroup
                                className={cn(
                                    "border-ink-800 bg-ink-950 has-[[data-slot=input-group-control]:focus-visible]:border-primary",
                                    errors.username && "border-rose-700",
                                )}
                            >
                                <InputGroupAddon className="pl-3">
                                    <InputGroupText className="gap-1.5 text-ink-600">
                                        <div>{env.APP_URL}</div>
                                        <div>/</div>
                                    </InputGroupText>
                                </InputGroupAddon>
                                <InputGroupInput
                                    name="username"
                                    autoComplete="username"
                                    aria-invalid={errors.username ? true : undefined}
                                    className="pr-3 text-sm text-ink-100 md:text-sm"
                                    value={data.username}
                                    onChange={(e) => setData("username", e.target.value)}
                                />
                            </InputGroup>
                            {errors.username && (
                                <span className="text-xs text-rose-400">{errors.username}</span>
                            )}
                        </Label>
                        <Label className="flex-col items-stretch gap-1.5 font-normal tracking-normal normal-case select-auto sm:col-span-2">
                            <span className="flex justify-between text-sm text-ink-300">
                                Bio{" "}
                                <span
                                    className={cn(
                                        "text-xs text-ink-600",
                                        data.bio.trim().length > maxBioLength && "text-rose-400",
                                    )}
                                >
                                    {data.bio.trim().length} / {maxBioLength}
                                </span>
                            </span>
                            <Textarea
                                name="bio"
                                rows={3}
                                aria-invalid={errors.bio ? true : undefined}
                                className={cn(
                                    "field-sizing-fixed border-ink-800 bg-ink-950 p-3 text-sm text-ink-100 focus-visible:border-primary md:text-sm",
                                    errors.bio && "border-rose-700",
                                )}
                                value={data.bio}
                                onChange={(e) => setData("bio", e.target.value)}
                            />
                            {errors.bio && (
                                <span className="text-xs text-rose-400">{errors.bio}</span>
                            )}
                        </Label>
                        <TextField
                            label="Keyboard"
                            name="keyboard"
                            placeholder="e.g. Keychron Q1, Cherry Brown"
                            value={data.keyboard}
                            onChange={(v) => setData("keyboard", v)}
                            error={errors.keyboard}
                        />
                    </div>
                </CardContent>
                <CardFooter className="mt-6 flex-wrap gap-3 px-0">
                    <Button
                        type="submit"
                        size="sm"
                        disabled={processing}
                        className="text-sm font-medium tracking-normal text-ink-950 normal-case hover:bg-primary hover:opacity-90"
                    >
                        {processing ? "Saving…" : "Save changes"}
                    </Button>
                    {recentlySuccessful && (
                        <span className="flex items-center gap-1 text-xs text-emerald-400">
                            <CheckIcon className="size-3" stroke="currentColor" />
                            Saved
                        </span>
                    )}
                </CardFooter>
            </Form>
        </Card>
    );
};
