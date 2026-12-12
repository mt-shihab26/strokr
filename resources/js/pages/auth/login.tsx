import type { ReactNode } from "react";

import { useForm } from "@inertiajs/react";
import { routes } from "@/lib/routes";
import { clearClientSavedSettings } from "@/hooks/use-settings";

import { Link } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { LogInIcon } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { EmailField } from "@/components/elements/email-field";
import { PasswordField } from "@/components/elements/password-field";
import { AuthLayout } from "@/components/layouts/auth-layout";
import { RootLayout } from "@/components/layouts/root-layout";
import { ForgotPasswordLink } from "@/components/screens/auth/forgot-password-link";
import { GitHubButton } from "@/components/screens/auth/github-button";
import { Form } from "@/components/elements/form";

const Login = () => {
    const { data, setData, post, processing, errors } = useForm({
        email: "",
        password: "",
        remember: true,
    });

    const handleSubmit = () => {
        post(routes.login, {
            onSuccess: clearClientSavedSettings,
            onFinish: () => setData("password", ""),
        });
    };

    return (
        <AuthLayout
            title="Sign in"
            description="Sign in to strokr to sync your typing history and join the leaderboard."
            heading="Welcome back"
            subheading="Sign in to sync your history and join the leaderboard."
        >
            <Form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 border border-ink-900 bg-ink-900/40 p-6 shadow-sm"
            >
                <GitHubButton />
                <EmailField
                    value={data.email}
                    onChange={(v) => setData("email", v)}
                    error={errors.email}
                />
                <PasswordField
                    aside={<ForgotPasswordLink />}
                    value={data.password}
                    onChange={(v) => setData("password", v)}
                    error={errors.password}
                />
                <Label className="font-normal tracking-normal text-ink-500 normal-case">
                    <Checkbox
                        name="remember"
                        checked={data.remember}
                        onCheckedChange={(checked) => setData("remember", checked)}
                        className="size-3.5 border-ink-700 [&_svg]:size-3"
                    />
                    Keep me signed in
                </Label>
                <Button
                    type="submit"
                    disabled={processing}
                    className="h-10 text-sm font-medium tracking-normal text-ink-950 normal-case hover:bg-primary hover:opacity-90"
                >
                    {processing ? <Spinner className="size-4" /> : <LogInIcon className="size-4" />}
                    Sign in
                </Button>
            </Form>
            <p className="mt-6 text-center text-sm text-ink-500">
                No account?{" "}
                <Link href={routes.signup} className="text-primary hover:underline">
                    Sign up
                </Link>
            </p>
        </AuthLayout>
    );
};

Login.layout = (page: ReactNode) => <RootLayout>{page}</RootLayout>;

export default Login;
