import type { TUser } from "@/types/models";
import type { ReactNode } from "react";

import { routes } from "@/lib/routes";

import { Link } from "@inertiajs/react";
import { Sidebar } from "@/components/screens/account/profile/edit/sidebar";
import { Profile } from "@/components/screens/account/profile/edit/profile";
import { Account } from "@/components/screens/account/profile/edit/account";
import { Privacy } from "@/components/screens/account/profile/edit/privacy";
import { Danger } from "@/components/screens/account/profile/edit/danger";
import { SiteLayout } from "@/components/layouts/site-layout";
import { RootLayout } from "@/components/layouts/root-layout";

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
                <Sidebar />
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
