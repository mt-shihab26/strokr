import {
    getStrength,
    getStrengthColor,
    getStrengthLabel,
    isTooShort,
    minPasswordLength,
    strengthColors,
} from "@/lib/password";

import type { ReactNode } from "react";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { useForm } from "@inertiajs/react";
import { messages } from "@/lib/messages";
import { routes } from "@/lib/routes";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { PasswordField } from "@/components/elements/password-field";
import { Form } from "@/components/elements/form";
import { LockIcon } from "@/components/icons/lock-icon";
import { AuthLayout } from "@/components/layouts/auth-layout";
import { RootLayout } from "@/components/layouts/root-layout";
import { Link } from "@inertiajs/react";

const ResetPassword = ({ token, email }: { token: string; email: string }) => {
    const [visible, setVisible] = useState(false);

    const { data, setData, errors, processing, post } = useForm<{
        token: string;
        email: string;
        password: string;
        password_confirmation: string;
    }>({
        token: token,
        email: email,
        password: "",
        password_confirmation: "",
    });

    const strength = getStrength(data.password);
    const tooShort = isTooShort(data.password);

    const handleSubmit = () => {
        post(routes.reset_password, {
            onFinish: () => {
                setData((data) => ({ ...data, password: "", password_confirmation: "" }));
            },
        });
    };

    return (
        <AuthLayout
            title="Reset password"
            icon={<LockIcon className="size-6 text-primary" stroke="currentColor" />}
            heading="Choose a new password"
            subheading="Pick something you haven't used here before."
        >
            <Form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 border border-ink-900 bg-ink-900/40 p-6 shadow-sm"
            >
                <div className="flex flex-col gap-2">
                    <PasswordField
                        label="New password"
                        autoComplete="new-password"
                        placeholder={`At least ${minPasswordLength} characters`}
                        value={data.password}
                        onChange={(v) => setData("password", v)}
                        visible={visible}
                        onVisibleChange={setVisible}
                        error={
                            errors.password ?? (tooShort ? messages.passwordTooShort : undefined)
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
                    {strength > 0 && (
                        <p className="text-xs text-ink-500">{getStrengthLabel(strength)}</p>
                    )}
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
                <Button
                    type="submit"
                    disabled={processing}
                    className="h-10 text-sm font-medium tracking-normal text-ink-950 normal-case hover:bg-primary hover:opacity-90"
                >
                    {processing ? (
                        <Spinner className="size-4" />
                    ) : (
                        <LockIcon className="size-4" stroke="currentColor" />
                    )}
                    Update password
                </Button>
            </Form>
            <p className="mt-6 text-center text-sm text-ink-500">
                <Link href={routes.login} className="text-primary hover:underline">
                    ← Back to sign in
                </Link>
            </p>
        </AuthLayout>
    );
};

ResetPassword.layout = (page: ReactNode) => <RootLayout>{page}</RootLayout>;

export default ResetPassword;
