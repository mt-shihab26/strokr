import { Link } from "@inertiajs/react";
import { routes } from "@/lib/routes";
import { LogoMarkIcon } from "@/components/icons/logo-mark-icon";
import { LogoWideIcon } from "@/components/icons/logo-wide-icon";

export const Logo = () => {
    return (
        <Link
            href={routes.home}
            aria-label="strokr home"
            className="group flex items-center px-1.5 py-1"
        >
            <span className="sm:hidden">
                <LogoMarkIcon className="size-8" role="img" aria-label="strokr" />
            </span>
            <span className="hidden sm:block">
                <LogoWideIcon />
            </span>
        </Link>
    );
};
