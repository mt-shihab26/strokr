import type { ReactNode } from "react";

import { useForm } from "@inertiajs/react";
import { routes } from "@/lib/routes";

import { RootLayout } from "@/components/layouts/root-layout";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { EmailField } from "@/components/elements/email-field";
import { CheckIcon } from "@/components/icons/check-icon";
import { KeyIcon } from "@/components/icons/key-icon";
import { MailIcon } from "@/components/icons/mail-icon";
import { AuthLayout } from "@/components/layouts/auth-layout";
import { Form } from "@/components/elements/form";
import { Link } from "@inertiajs/react";

const ForgotPassword = () => {
    const { data, setData, errors, processing, post, recentlySuccessful } = useForm<{
        email: string;
    }>({
        email: "",
    });

    const handleSubmit = async () => {
        post(routes.forgot_password);
    };

    return (
        <AuthLayout
            title="Forgot password"
            icon={<KeyIcon className="size-6 text-primary" stroke="currentColor" />}
            heading="Forgot your password?"
            subheading="Enter your email and we'll send you a link to reset it."
        >
            <Form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 border border-ink-900 bg-ink-900/40 p-6 shadow-sm"
            >
                <EmailField
                    value={data.email}
                    onChange={(v) => setData("email", v)}
                    error={errors.email}
                />
                <Button
                    type="submit"
                    disabled={processing}
                    className="h-10 text-sm font-medium tracking-normal text-ink-950 normal-case hover:bg-primary hover:opacity-90"
                >
                    {processing ? (
                        <Spinner className="size-4" />
                    ) : (
                        <MailIcon className="size-4" stroke="currentColor" />
                    )}
                    Send reset link
                </Button>
            </Form>
            {recentlySuccessful && (
                <div
                    role="status"
                    className="mt-4 flex items-start gap-3 border border-success/30 bg-success/10 p-4 text-sm text-ink-300"
                >
                    <CheckIcon
                        className="mt-0.5 size-4 shrink-0 text-success"
                        stroke="currentColor"
                    />
                    <p>
                        If an account exists for that email, a reset link is on its way. It expires
                        in 30 minutes.
                    </p>
                </div>
            )}
            <p className="mt-6 text-center text-sm text-ink-500">
                <Link href={routes.login} className="text-primary hover:underline">
                    ← Back to sign in
                </Link>
            </p>
        </AuthLayout>
    );
};

ForgotPassword.layout = (page: ReactNode) => <RootLayout>{page}</RootLayout>;

export default ForgotPassword;
