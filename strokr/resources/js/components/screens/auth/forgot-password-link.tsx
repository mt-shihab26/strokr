import { Link } from "@inertiajs/react";
import { routes } from "@/lib/routes";

export const ForgotPasswordLink = () => {
    return (
        <Link href={routes.forgotPassword} className="text-xs text-ink-500 hover:text-primary">
            Forgot?
        </Link>
    );
};
