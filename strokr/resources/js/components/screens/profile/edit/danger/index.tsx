import type { TUser } from "@/types/models";


import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ExportData } from "./export-data";
import { DeleteAccount } from "./delete-account";

export const Danger = ({ user }: { user: TUser }) => {
    return (
        <Card
            id="danger"
            className="scroll-mt-28 gap-0 border border-ink-900 border-rose-500/20 bg-ink-900/30 bg-rose-500/5 p-6 shadow-none ring-0"
        >
            <CardHeader className="px-0">
                <CardTitle className="font-sans text-base font-medium tracking-normal text-ink-100 text-rose-300 normal-case">
                    Delete account
                </CardTitle>
                <CardDescription className="text-sm text-ink-400">
                    Permanently deletes your profile, history and leaderboard entries. This can't be
                    undone.
                </CardDescription>
            </CardHeader>
            <CardContent className="mt-5 flex flex-wrap gap-2 px-0">
                <ExportData user={user} />
                <DeleteAccount user={user} />
            </CardContent>
        </Card>
    );
};
