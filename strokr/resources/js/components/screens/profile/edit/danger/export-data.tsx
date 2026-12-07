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
import { formatMonthYear } from "@/lib/utils";
import { routes } from "@/lib/routes";

import { Button } from "@/components/ui/button";
import { Form } from "@/components/elements/form";

export const ExportData = ({ user }: { user: TUser }) => {
    const [open, setOpen] = useState(false);

    const { post, processing } = useForm({});

    const handleSubmit = () => {
        post(routes.profile_export, {
            preserveScroll: true,
            onSuccess: () => setOpen(false),
        });
    };

    const rows: [string, string][] = [
        ["Username", user.username],
        ["Email", `${user.email} · ${user.email_verified_at ? "verified" : "not verified"}`],
        ["Bio", user.bio || "—"],
        ["Keyboard", user.keyboard || "—"],
        ["Leaderboard", user.show_on_leaderboard ? "Shown" : "Hidden"],
        ["Profile", user.public_profile ? "Public" : "Private"],
        ["Joined", formatMonthYear(user.created_at)],
    ];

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
                            We'll email a JSON file with everything below to {user.email}.
                        </DialogDescription>
                    </DialogHeader>
                    <dl className="grid grid-cols-[7rem_1fr] gap-x-4 gap-y-2 border border-ink-800 bg-ink-950 p-4 text-sm">
                        {rows.map(([label, value]) => (
                            <div key={label} className="contents">
                                <dt className="text-ink-500">{label}</dt>
                                <dd className="break-words text-ink-100">{value}</dd>
                            </div>
                        ))}
                    </dl>
                    <DialogFooter>
                        <DialogClose render={<Button variant="outline">Cancel</Button>} />
                        <Button type="submit" disabled={processing}>
                            {processing ? "Sending…" : "Email me my data"}
                        </Button>
                    </DialogFooter>
                </Form>
            </DialogContent>
        </Dialog>
    );
};
