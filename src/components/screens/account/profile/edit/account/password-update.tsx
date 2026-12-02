import { Button } from "@/components/ui/button";

export const PasswordUpdate = () => {
    return (
        <div className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
            <div>
                <p className="text-sm text-ink-100">Password</p>
                <p className="text-xs text-ink-500">Last changed 3 months ago</p>
            </div>
            <Button
                variant="outline"
                size="xs"
                className="h-auto rounded-lg border-ink-800 px-3 py-1.5 text-sm font-normal tracking-normal text-ink-300 normal-case hover:bg-ink-900"
            >
                Update
            </Button>
        </div>
    );
};
