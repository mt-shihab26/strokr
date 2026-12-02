import { Link } from "@tanstack/react-router";

export const ForgotPasswordLink = () => {
    return (
        <Link to="/forgot-password" className="text-xs text-ink-500 hover:text-primary">
            Forgot?
        </Link>
    );
};
