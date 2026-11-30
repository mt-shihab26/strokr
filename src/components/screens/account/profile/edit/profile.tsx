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

import type { TProfileInput } from "@/validations/profile";

import { useRouteContext, useRouter } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { isCountryCode } from "@/lib/countries";
import { envClient } from "@/lib/env-client";
import { useForm } from "@/hooks/use-form";
import { updateProfile } from "@/actions/profile/update";
import { maxBioLength, validateProfile } from "@/validations/profile";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CountrySelect } from "@/components/elements/country-select";
import { Field } from "@/components/elements/field";
import { CheckIcon } from "@/components/icons/check-icon";
import { Photo } from "./photo";

export const Profile = () => {
    const router = useRouter();

    const { user } = useRouteContext({ from: "/_account/profile/edit" });

    const { data, setData, errors, processing, recentlySuccessful, submit } =
        useForm<TProfileInput>(
            {
                username: user.username,
                bio: user.bio ?? "",
                keyboard: user.keyboard ?? "",
                country: isCountryCode(user.country) ? user.country : "",
            },
            {
                validate: validateProfile,
                submit: (data) => updateProfile({ data }),
                onSuccess: () => router.invalidate(),
            },
        );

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
                <Photo />
            </CardContent>
            <form method="post" noValidate onSubmit={submit}>
                <CardContent className="px-0">
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        <Label className="flex-col items-stretch gap-1.5 font-normal tracking-normal normal-case select-auto">
                            <span className="text-sm text-ink-300">Username</span>
                            <InputGroup
                                className={cn(
                                    "rounded-lg border-ink-800 bg-ink-950 has-[[data-slot=input-group-control]:focus-visible]:border-primary",
                                    errors.username && "border-rose-700",
                                )}
                            >
                                <InputGroupAddon className="pl-3">
                                    <InputGroupText className="text-ink-600">
                                        {envClient.APP_URL}/
                                    </InputGroupText>
                                </InputGroupAddon>
                                <InputGroupInput
                                    name="username"
                                    autoComplete="username"
                                    aria-invalid={errors.username ? true : undefined}
                                    className="pr-3 text-sm text-ink-100 md:text-sm"
                                    value={data.username}
                                    onChange={(event) => setData("username", event.target.value)}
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
                                    "field-sizing-fixed rounded-lg border-ink-800 bg-ink-950 p-3 text-sm text-ink-100 focus-visible:border-primary md:text-sm",
                                    errors.bio && "border-rose-700",
                                )}
                                value={data.bio}
                                onChange={(event) => setData("bio", event.target.value)}
                            />
                            {errors.bio && (
                                <span className="text-xs text-rose-400">{errors.bio}</span>
                            )}
                        </Label>
                        <Field
                            label="Keyboard"
                            name="keyboard"
                            placeholder="e.g. Keychron Q1, Cherry Brown"
                            value={data.keyboard}
                            onChange={(event) => setData("keyboard", event.target.value)}
                            error={errors.keyboard}
                        />
                        <CountrySelect
                            name="country"
                            value={data.country}
                            onChange={(country) =>
                                setData("country", country as TProfileInput["country"])
                            }
                            error={errors.country}
                        />
                    </div>
                </CardContent>
                <CardFooter className="mt-6 flex-wrap gap-3 px-0">
                    <Button
                        type="submit"
                        size="sm"
                        disabled={processing}
                        className="rounded-lg border-ink-800 text-sm font-medium font-normal tracking-normal text-ink-300 text-ink-950 normal-case hover:bg-ink-900 hover:bg-primary hover:opacity-90"
                    >
                        {processing ? "Saving…" : "Save changes"}
                    </Button>
                    {recentlySuccessful && (
                        <span className="flex items-center gap-1 text-xs text-emerald-400">
                            <CheckIcon className="size-3" stroke="currentColor" />
                            Saved
                        </span>
                    )}
                    {errors.form && (
                        <span role="alert" className="text-xs text-rose-400">
                            {errors.form}
                        </span>
                    )}
                </CardFooter>
            </form>
        </Card>
    );
};
