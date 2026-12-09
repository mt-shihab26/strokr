import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { routes } from "@/lib/routes";
import { usePage } from "@inertiajs/react";

import { Link } from "@inertiajs/react";
import { SiteLayout } from "@/components/layouts/site-layout";

const tabs = [
    { href: routes.about, label: "About" },
    { href: routes.privacy, label: "Privacy" },
    { href: routes.terms, label: "Terms" },
    { href: routes.sitemap, label: "Sitemap" },
];

export const InfoLayout = ({
    title,
    description,
    children,
}: {
    title: string;
    description?: string;
    children: ReactNode;
}) => {
    const { url } = usePage();

    return (
        <SiteLayout title={title} description={description}>
            <div className="flex flex-col gap-10">
                <nav className="flex w-fit gap-1 bg-ink-900/60 p-1 text-sm" aria-label="Info pages">
                    {tabs.map((tab) => {
                        const active = tab.href === url;
                        return (
                            <Link
                                key={tab.href}
                                href={tab.href}
                                aria-current={active ? "page" : undefined}
                                className={cn(
                                    "px-4 py-1.5",
                                    active
                                        ? "bg-ink-800 text-ink-100 shadow-sm"
                                        : "text-ink-500 hover:text-ink-200",
                                )}
                            >
                                {tab.label}
                                {url}
                            </Link>
                        );
                    })}
                </nav>
                {children}
            </div>
        </SiteLayout>
    );
};
