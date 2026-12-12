import {
    getStrength,
    getStrengthColor,
    isTooShort,
    minPasswordLength,
    strengthColors,
} from "@/lib/password";

import type { ReactNode } from "react";
import type { TSettingValues } from "@/hooks/use-settings";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { useSetting } from "@/hooks/shared-hooks";
import { clearClientSavedSettings } from "@/hooks/use-settings";
import { messages } from "@/lib/messages";
import { routes } from "@/lib/routes";
import { useForm, usePage } from "@inertiajs/react";

import { RootLayout } from "@/components/layouts/root-layout";
import { Form } from "@/components/elements/form";
import { Link } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { UserPlusIcon } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { EmailField } from "@/components/elements/email-field";
import { GitHubButton } from "@/components/screens/auth/github-button";
import { PasswordField } from "@/components/elements/password-field";
import { AuthLayout } from "@/components/layouts/auth-layout";
import { TextField } from "@/components/elements/text-field";

const Signup = () => {
    const { setting } = useSetting();
    const { shared } = usePage().props;

    const [visible, setVisible] = useState(false);

    const { data, setData, post, processing, errors } = useForm<{
        username: string;
        email: string;
        password: string;
        password_confirmation: string;
        show_on_leaderboard: boolean;
        setting: TSettingValues;
    }>({
        username: "",
        email: "",
        password: "",
        password_confirmation: "",
        show_on_leaderboard: false,
        setting,
    });

    const handleSubmit = () => {
        post(routes.signup, {
            onSuccess: clearClientSavedSettings,
            onError: (errors) => {
                if (!Object.keys(errors).some((key) => key.startsWith("setting."))) return;
                clearClientSavedSettings();
                setData("setting", shared.setting);
            },
            onFinish: () => {
                setData((data) => ({ ...data, password: "", password_confirmation: "" }));
            },
        });
    };

    const hasSettingErrors = Object.keys(errors).some((key) => key.startsWith("setting."));

    const strength = getStrength(data.password);

    return (
        <AuthLayout
            title="Sign up"
            description="Keep your history across devices. Tests you've already taken come with you."
            heading="Create an account"
            subheading="Keep your history across devices. Tests you've already taken come with you."
        >
            <Form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 border border-ink-900 bg-ink-900/40 p-6 shadow-sm"
            >
                <GitHubButton />
                <TextField
                    label="Username"
                    name="username"
                    autoComplete="nickname"
                    placeholder="fastfingers"
                    value={data.username}
                    onChange={(v) => setData("username", v)}
                    error={errors.username}
                />
                <EmailField
                    autoComplete="username"
                    value={data.email}
                    onChange={(v) => setData("email", v)}
                    error={errors.email}
                />
                <div className="flex flex-col gap-2">
                    <PasswordField
                        autoComplete="new-password"
                        placeholder={`At least ${minPasswordLength} characters`}
                        value={data.password}
                        onChange={(v) => setData("password", v)}
                        visible={visible}
                        onVisibleChange={setVisible}
                        error={
                            errors.password ??
                            (isTooShort(data.password) ? messages.passwordTooShort : undefined)
                        }
                    />
                    <div className="flex gap-1">
                        {strengthColors.map((_, index) => (
                            <span
                                key={index}
                                className={cn(
                                    "h-1 flex-1",
                                    index < strength ? getStrengthColor(strength) : "bg-ink-800",
                                )}
                            />
                        ))}
                    </div>
                </div>
                <PasswordField
                    label="Confirm password"
                    name="confirm"
                    autoComplete="new-password"
                    placeholder="Type it again"
                    value={data.password_confirmation}
                    onChange={(v) => setData("password_confirmation", v)}
                    visible={visible}
                    onVisibleChange={setVisible}
                    error={errors.password_confirmation}
                />
                <Label className="items-start font-normal tracking-normal text-ink-500 normal-case">
                    <Checkbox
                        name="showOnLeaderboard"
                        className="mt-0.5 size-3.5 border-ink-700 [&_svg]:size-3"
                        checked={data.show_on_leaderboard}
                        onCheckedChange={(checked) => setData("show_on_leaderboard", checked)}
                    />
                    Show me on the public leaderboard
                </Label>
                {hasSettingErrors && (
                    <span className="text-xs text-rose-400">
                        Your saved settings were out of date and have been reset. Try again.
                    </span>
                )}
                <Button
                    type="submit"
                    disabled={processing}
                    className="h-10 text-sm font-medium tracking-normal text-ink-950 normal-case hover:bg-primary hover:opacity-90"
                >
                    {processing ? (
                        <Spinner className="size-4" />
                    ) : (
                        <UserPlusIcon className="size-4" />
                    )}
                    Create account
                </Button>
                <p className="text-center text-xs text-ink-600">
                    By signing up you agree to the{" "}
                    <Link href={routes.terms} className="underline hover:text-ink-300">
                        terms
                    </Link>{" "}
                    and{" "}
                    <Link href={routes.privacy} className="underline hover:text-ink-300">
                        privacy policy
                    </Link>
                    .
                </p>
            </Form>
            <p className="mt-6 text-center text-sm text-ink-500">
                Already have one?{" "}
                <Link href={routes.login} className="text-primary hover:underline">
                    Sign in
                </Link>
            </p>
        </AuthLayout>
    );
};

Signup.layout = (page: ReactNode) => <RootLayout>{page}</RootLayout>;

export default Signup;
