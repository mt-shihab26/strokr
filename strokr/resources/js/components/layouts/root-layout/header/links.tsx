import { Link, usePage } from "@inertiajs/react";
import { Tip, focusTip } from "./tip";
import { cn } from "@/lib/utils";
import { headerLinks } from "@/lib/links";

export const Links = () => {
    const { url } = usePage();
    const pathname = url.split("?")[0];

    return (
        <nav className="flex items-center gap-0.5 bg-ink-900/60 p-1" aria-label="Main">
            {headerLinks.map((link) => {
                const active = link.href === pathname;
                return (
                    <Link
                        key={link.href}
                        href={link.href}
                        aria-label={link.label}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                            "group/tip relative grid size-9 place-items-center",
                            active
                                ? "bg-ink-800 text-primary shadow-sm"
                                : "text-ink-500 hover:bg-ink-800/60 hover:text-ink-100",
                        )}
                    >
                        <link.icon className="size-4.5" stroke="currentColor" />
                        {active && <span className="absolute -bottom-0.5 h-0.5 w-4 bg-primary" />}
                        <Tip className={focusTip}>{link.label}</Tip>
                    </Link>
                );
            })}
        </nav>
    );
};
