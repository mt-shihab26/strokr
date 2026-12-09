import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { usePage } from "@inertiajs/react";
import { useUser } from "@/hooks/use-user";
import { cn, getInitials, getPublicFile } from "@/lib/utils";
import { useLogout } from "@/hooks/use-logout";
import { routes } from "@/lib/routes";

import { Tip } from "./tip";
import { Link } from "@inertiajs/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const itemClassName =
    "flex w-full cursor-pointer items-center px-2 py-1.5 text-left text-sm font-normal tracking-normal text-ink-300 normal-case hover:bg-ink-800 focus:bg-ink-800 focus:text-ink-100";

export const Profile = () => {
    const { url } = usePage();
    const { user } = useUser();
    const { logout } = useLogout();

    if (!user) {
        return (
            <Link
                href={routes.login}
                className="px-3 py-1.5 text-sm text-ink-300 hover:bg-ink-900 hover:text-ink-100"
            >
                Sign in
            </Link>
        );
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                aria-label="Account"
                className={cn(
                    "group/tip relative cursor-pointer ring-2 ring-offset-2 ring-offset-ink-950 data-popup-open:ring-primary",
                    url === routes.profile ? "ring-primary" : "ring-transparent hover:ring-ink-700",
                )}
            >
                <Avatar className="size-9 after:hidden">
                    {user.avatar && (
                        <AvatarImage src={getPublicFile(user.avatar)} alt={user.username} />
                    )}
                    <AvatarFallback className="bg-linear-to-br from-primary/80 to-ink-700 font-mono text-xs font-bold text-ink-950">
                        {getInitials(user.username)}
                    </AvatarFallback>
                </Avatar>
                <Tip className="group-data-popup-open/tip:hidden">{user.username}</Tip>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align="end"
                sideOffset={8}
                className="z-40 w-56 min-w-0 border border-ink-800 bg-ink-900 p-1 text-ink-300 shadow-xl ring-0"
            >
                <div className="px-2 py-1.5">
                    <p className="truncate text-sm text-ink-100">{user.username}</p>
                    <p className="truncate text-xs text-ink-500">{user.email}</p>
                </div>
                <DropdownMenuSeparator className="my-1 bg-ink-800" />
                <DropdownMenuItem render={<Link href={routes.profile} />} className={itemClassName}>
                    Profile
                </DropdownMenuItem>
                <DropdownMenuItem
                    render={<Link href={routes.settings} />}
                    className={itemClassName}
                >
                    Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator className="my-1 bg-ink-800" />
                <DropdownMenuItem onClick={logout} className={itemClassName}>
                    Log out
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};
