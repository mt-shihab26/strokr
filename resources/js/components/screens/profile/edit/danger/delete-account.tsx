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
import { cn } from "@/lib/utils";
import { useForm } from "@inertiajs/react";
import { routes } from "@/lib/routes";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Trash2Icon } from "lucide-react";
import { Form } from "@/components/elements/form";
import { TextField } from "@/components/elements/text-field";
import { PasswordField } from "@/components/elements/password-field";

export const DeleteAccount = ({ user }: { user: TUser }) => {
    const [open, setOpen] = useState(false);

    const {
        data,
        setData,
        errors,
        delete: destroy,
        processing,
    } = useForm({
        username: "",
        current_password: "",
    });

    const confirmed = data.username === user.username && data.current_password !== "";

    const handleSubmit = () => {
        if (!confirmed) return;

        destroy(routes.profile, {
            preserveScroll: true,
            onSuccess: () => setOpen(false),
        });
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger
                render={
                    <Button
                        size="sm"
                        className={cn(
                            "font-normal tracking-normal normal-case",
                            "bg-rose-600 text-sm font-medium text-white hover:bg-rose-500",
                        )}
                    >
                        Delete account
                    </Button>
                }
            />
            <DialogContent className="sm:max-w-md">
                <Form onSubmit={handleSubmit} className="grid gap-4">
                    <DialogHeader>
                        <DialogTitle>Delete your account?</DialogTitle>
                        <DialogDescription>
                            Your profile, tests, achievements and leaderboard entries will be
                            removed for good.
                        </DialogDescription>
                    </DialogHeader>
                    <TextField
                        label={
                            <span className="text-ink-400">
                                Type <span className="font-mono text-ink-100">{user.username}</span>{" "}
                                to confirm
                            </span>
                        }
                        name="username"
                        autoComplete="off"
                        className="font-mono focus-visible:border-rose-500"
                        value={data.username}
                        onChange={(v) => setData("username", v)}
                        error={errors.username}
                    />
                    <PasswordField
                        label="Current password"
                        name="current_password"
                        value={data.current_password}
                        onChange={(v) => setData("current_password", v)}
                        error={errors.current_password}
                    />
                    <DialogFooter>
                        <DialogClose render={<Button variant="outline">Cancel</Button>} />
                        <Button
                            type="submit"
                            disabled={!confirmed || processing}
                            className="bg-rose-600 font-medium text-white hover:bg-rose-500"
                        >
                            {processing ? (
                                <Spinner className="size-4" />
                            ) : (
                                <Trash2Icon className="size-4" />
                            )}
                            Delete account
                        </Button>
                    </DialogFooter>
                </Form>
            </DialogContent>
        </Dialog>
    );
};
