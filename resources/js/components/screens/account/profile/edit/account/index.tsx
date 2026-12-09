import type { TUser } from "@/types/models";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmailUpdate } from "./email-update";
import { PasswordUpdate } from "./password-update";

export const Account = ({ user }: { user: TUser }) => {
    return (
        <Card
            id="account"
            className="scroll-mt-28 gap-0 border border-ink-900 bg-ink-900/30 p-6 shadow-none ring-0"
        >
            <CardHeader className="px-0">
                <CardTitle className="font-sans text-base font-medium tracking-normal text-ink-100 normal-case">
                    Account
                </CardTitle>
            </CardHeader>
            <CardContent className="mt-6 divide-y divide-ink-900 px-0">
                <EmailUpdate user={user} />
                <PasswordUpdate />
            </CardContent>
        </Card>
    );
};
