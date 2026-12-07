import type { TUser } from "@/types/models";

import { Button } from "@/components/ui/button";

export const ExportData = ({ user }: { user: TUser }) => {
    return (
        <Button
            variant="outline"
            size="sm"
            className="border-ink-800 text-sm font-normal tracking-normal text-ink-300 normal-case hover:bg-ink-900"
        >
            Export my data
        </Button>
    );
};
