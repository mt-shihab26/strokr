import { usePage } from "@inertiajs/react";
import { useUser } from "@/hooks/shared-hooks";
import { routes } from "@/lib/routes";

import { Link } from "@inertiajs/react";

export const VerifyEmailBar = () => {
    const { url } = usePage();
    const { user } = useUser();

    if (!user || user.email_verified_at || url.startsWith(routes.verify_email)) return null;

    return (
        <div
            role="status"
            className="-mx-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 border-b border-warning/30 bg-warning/10 px-6 py-2 text-sm text-ink-300"
        >
            <span>
                Verify <span className="font-medium text-ink-100">{user.email}</span> to save your
                results and join the leaderboard.
            </span>
            <Link
                href={routes.verify_email}
                className="font-medium text-ink-100 underline decoration-warning underline-offset-2 hover:decoration-2"
            >
                Verify now
            </Link>
        </div>
    );
};
