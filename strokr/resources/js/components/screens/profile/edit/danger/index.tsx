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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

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
                <Button
                    variant="outline"
                    size="sm"
                    className="border-ink-800 text-sm font-normal tracking-normal text-ink-300 normal-case hover:bg-ink-900"
                >
                    Export my data
                </Button>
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
                                Your profile, tests, achievements and leaderboard entries will be
                                removed for good.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <Label className="flex-col items-stretch gap-1.5 text-sm font-normal tracking-normal text-ink-400 normal-case select-auto">
                            <span>
                                Type <span className="font-mono text-ink-100">{user.username}</span>{" "}
                                to confirm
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
            </CardContent>
        </Card>
    );
};
