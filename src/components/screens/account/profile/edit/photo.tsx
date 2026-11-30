import { useRouteContext } from "@tanstack/react-router";
import { getInitials } from "@/lib/utils";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export const Photo = () => {
    const { user } = useRouteContext({ from: "/_account/profile/edit" });

    return (
        <div className="mt-6 flex flex-wrap items-center gap-5">
            <div className="group relative">
                <Avatar className="size-20 after:hidden">
                    <AvatarFallback className="bg-linear-to-br from-primary/80 to-ink-700 font-mono text-2xl font-bold text-ink-950">
                        {getInitials(user.username)}
                    </AvatarFallback>
                </Avatar>
                <button className="absolute inset-0 grid place-items-center rounded-full bg-ink-950/70 text-xs text-ink-100 opacity-0 group-hover:opacity-100">
                    Change
                </button>
            </div>
            <div className="flex gap-2">
                <Button
                    variant="outline"
                    size="xs"
                    className="h-auto rounded-lg border-ink-800 px-3 py-1.5 text-sm font-normal tracking-normal text-ink-300 normal-case hover:bg-ink-900"
                >
                    Upload photo
                </Button>
                <Button
                    variant="ghost"
                    size="xs"
                    className="h-auto rounded-lg border-ink-800 px-3 py-1.5 text-sm font-normal tracking-normal text-ink-300 text-ink-500 normal-case hover:bg-ink-900 hover:bg-transparent hover:text-rose-400"
                >
                    Remove
                </Button>
            </div>
        </div>
    );
};
