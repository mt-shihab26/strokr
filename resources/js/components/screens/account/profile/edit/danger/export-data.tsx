import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

import type { TUser } from "@/types/models";

import { useState } from "react";
import { useForm } from "@inertiajs/react";
import { routes } from "@/lib/routes";

import { Button } from "@/components/ui/button";
import { Form } from "@/components/elements/form";
import { Spinner } from "@/components/ui/spinner";
import { DownloadIcon } from "lucide-react";

export const ExportData = ({ user }: { user: TUser }) => {
    const [open, setOpen] = useState(false);

    const { post, processing } = useForm({});

    const handleSubmit = () => {
        post(routes.profile_export, {
            preserveScroll: true,
            onSuccess: () => setOpen(false),
        });
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger
                render={
                    <Button
                        variant="outline"
                        size="sm"
                        className="border-ink-800 text-sm font-normal tracking-normal text-ink-300 normal-case hover:bg-ink-900"
                    >
                        Export my data
                    </Button>
                }
            />
            <DialogContent className="sm:max-w-md">
                <Form onSubmit={handleSubmit} className="grid gap-4">
                    <DialogHeader>
                        <DialogTitle>Export your data</DialogTitle>
                        <DialogDescription>
                            Get a copy of everything we store about you.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-3 text-sm text-ink-400">
                        <p>
                            Your export includes all the data tied to your account: your profile and
                            account details, privacy settings, typing test history, personal bests,
                            achievements and leaderboard entries.
                        </p>
                        <p>
                            We'll prepare it in the background and email it to{" "}
                            <span className="text-ink-100">{user.email}</span> as a JSON file. It
                            usually arrives within a few minutes. Check your spam folder if you
                            don't see it.
                        </p>
                    </div>
                    <DialogFooter>
                        <DialogClose render={<Button variant="outline">Cancel</Button>} />
                        <Button type="submit" disabled={processing}>
                            {processing ? (
                                <Spinner className="size-4" />
                            ) : (
                                <DownloadIcon className="size-4" />
                            )}
                            Email me my data
                        </Button>
                    </DialogFooter>
                </Form>
            </DialogContent>
        </Dialog>
    );
};
