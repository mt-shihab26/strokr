import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogMedia,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import type { TUser } from "@/types/models";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const DeleteAccount = ({ user }: { user: TUser }) => {
    return (
        <AlertDialog>
            <AlertDialogTrigger
                render={
                    <Button
                        size="sm"
                        className={cn(
                            "font-normal tracking-normal normal-case",
                            "bg-rose-600 text-sm font-medium text-white hover:bg-rose-500",
                        )}
                    />
                }
            >
                Delete account
            </AlertDialogTrigger>
            <AlertDialogContent className="border border-ink-800 bg-ink-900 shadow-2xl ring-0">
                <AlertDialogHeader>
                    <AlertDialogMedia className="size-10 bg-rose-500/15 text-rose-400">
                        !
                    </AlertDialogMedia>
                    <AlertDialogTitle className="font-sans text-base font-medium tracking-normal text-ink-100 normal-case">
                        Delete your account?
                    </AlertDialogTitle>
                    <AlertDialogDescription className="text-sm text-ink-400">
                        Your profile, tests, achievements and leaderboard entries will be removed
                        for good.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <Label className="flex-col items-stretch gap-1.5 text-sm font-normal tracking-normal text-ink-400 normal-case select-auto">
                    <span>
                        Type <span className="font-mono text-ink-100">{user.username}</span> to
                        confirm
                    </span>
                    <Input
                        autoComplete="off"
                        className={cn(
                            "h-10 border-ink-800 bg-ink-950 px-3 py-0 text-sm text-ink-100 placeholder:text-ink-600 focus-visible:border-primary md:text-sm",
                            "font-mono focus-visible:border-rose-500",
                        )}
                    />
                </Label>
                <AlertDialogFooter>
                    <AlertDialogCancel
                        size="sm"
                        className={cn(
                            "font-normal tracking-normal normal-case border-ink-800 text-sm text-ink-300 hover:bg-ink-900",
                            "hover:bg-ink-800",
                        )}
                    >
                        Cancel
                    </AlertDialogCancel>
                    <Button
                        size="sm"
                        className={cn(
                            "font-normal tracking-normal normal-case",
                            "bg-rose-600 text-sm font-medium text-white hover:bg-rose-500",
                        )}
                    >
                        Delete account
                    </Button>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
};
