import type { ReactNode } from "react";

import { router, useForm, usePage } from "@inertiajs/react";
import { useEffect, useState } from "react";
import { formatSeconds } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { RootLayout } from "@/components/layouts/root-layout";
import { MailIcon } from "@/components/icons/mail-icon";
import { AuthLayout } from "@/components/layouts/auth-layout";

const resendCooldown = 60;

const VerifyEmail = ({ email }: { email: string }) => {
    const { post, processing } = useForm({});

    const linkError = new URLSearchParams(usePage().url.split("?")[1] ?? "").has("error");

    const [error, setError] = useState(
        linkError ? "That link is invalid or has expired. Send a new one." : undefined,
    );
    const [notice, setNotice] = useState<string>();
    const [cooldown, setCooldown] = useState(0);

    useEffect(() => {
        if (cooldown <= 0) return;
        const id = setTimeout(() => setCooldown((value) => value - 1), 1000);
        return () => clearTimeout(id);
    }, [cooldown]);

    const handleResend = () => {
        setError(undefined);
        setNotice(undefined);
        setCooldown(resendCooldown);
        post("/verify-email", {
            preserveScroll: true,
            onSuccess: () => setNotice("We sent you a new link."),
            onError: () => {
                setCooldown(0);
                setError("Couldn't send a new link. Try again.");
            },
        });
    };

    const handleChangeEmail = () => {
        router.post("/logout", {}, { onSuccess: () => router.visit("/signup") });
    };

    return (
        <AuthLayout
            title="Verify email — strokr"
            description={`We sent a verification link to ${email}`}
            icon={<MailIcon className="size-6 text-primary" stroke="currentColor" />}
            heading="Check your inbox"
            subheading={
                <>
                    We sent a verification link to <span className="text-ink-300">{email}</span>
                </>
            }
        >
            <div className="flex flex-col gap-5 border border-ink-900 bg-ink-900/40 p-6 text-center shadow-sm">
                <p className="text-sm text-ink-400">
                    Open the email and click the link to verify your account. It expires in 24
                    hours.
                </p>
                {error && (
                    <p role="alert" className="text-xs text-rose-400">
                        {error}
                    </p>
                )}
                {notice && (
                    <p role="status" className="text-xs text-emerald-400">
                        {notice}
                    </p>
                )}
                <Button
                    type="button"
                    onClick={handleResend}
                    disabled={cooldown > 0 || processing}
                    className="h-10 text-sm font-medium tracking-normal text-ink-950 normal-case hover:bg-primary hover:opacity-90"
                >
                    {cooldown > 0 ? `Resend in ${formatSeconds(cooldown)}` : "Resend link"}
                </Button>
            </div>
            <p className="mt-6 text-center text-sm text-ink-500">
                Wrong email?{" "}
                <button
                    type="button"
                    onClick={handleChangeEmail}
                    className="cursor-pointer text-primary hover:underline"
                >
                    Sign out and start over
                </button>
            </p>
        </AuthLayout>
    );
};

VerifyEmail.layout = (page: ReactNode) => <RootLayout>{page}</RootLayout>;

export default VerifyEmail;
