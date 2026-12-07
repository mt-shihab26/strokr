import type { TUser } from "@/types/models";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { routes } from "@/lib/routes";

import { Link } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Profile } from "@/components/screens/profile/edit/profile";
import { Account } from "@/components/screens/profile/edit/account";
import { Privacy } from "@/components/screens/profile/edit/privacy";
import { SiteLayout } from "@/components/layouts/site-layout";
import { RootLayout } from "@/components/layouts/root-layout";
import { Danger } from "@/components/screens/profile/edit/danger";

const sections = [
    ["profile", "Profile"],
    ["account", "Account"],
    ["privacy", "Privacy"],
    ["danger", "Delete account"],
];

const ProfileEdit = ({ user }: { user: TUser }) => {
    return (
        <SiteLayout title="Edit profile">
            <div>
                <Link href={routes.profile} className="text-sm text-ink-500 hover:text-ink-200">
                    ← Back to profile
                </Link>
                <h1 className="mt-2 text-2xl font-semibold text-ink-100">Edit profile</h1>
            </div>
            <div className="grid items-start gap-8 lg:grid-cols-[12rem_1fr]">
                <nav className="flex gap-1 overflow-x-auto lg:sticky lg:top-28 lg:flex-col">
                    {sections.map(([id, label], i) => (
                        <Button
                            key={id}
                            variant="ghost"
                            size="sm"
                            nativeButton={false}
                            render={<a href={`#${id}`} />}
                            className={cn(
                                "font-normal tracking-normal normal-case",
                                "h-auto justify-start px-3 py-2 text-sm",
                                i === 0
                                    ? "bg-ink-900 text-ink-100"
                                    : id === "danger"
                                      ? "text-rose-400/80 hover:bg-rose-500/10 hover:text-rose-400/80"
                                      : "text-ink-500 hover:bg-ink-900 hover:text-ink-200",
                            )}
                        >
                            {label}
                        </Button>
                    ))}
                </nav>
                <div className="flex flex-col gap-6">
                    <Profile user={user} />
                    <Account user={user} />
                    <Privacy user={user} />
                    <Danger user={user} />
                </div>
            </div>
        </SiteLayout>
    );
};

ProfileEdit.layout = (page: ReactNode) => <RootLayout>{page}</RootLayout>;

export default ProfileEdit;
