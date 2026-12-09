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
import { Spinner } from "@/components/ui/spinner";
import { MailIcon } from "@/components/icons/mail-icon";
import { EmailField } from "@/components/elements/email-field";
import { Form } from "@/components/elements/form";
import { PasswordField } from "@/components/elements/password-field";

export const EmailUpdate = ({ user }: { user: TUser }) => {
    const [open, setOpen] = useState(false);

    const { data, setData, patch, errors, processing, reset, clearErrors } = useForm({
        email: "",
        current_password: "",
    });

    const handleSubmit = () => {
        patch(routes.profile_email, {
            preserveScroll: true,
            onSuccess: () => changeOpen(false),
        });
    };

    const changeOpen = (next: boolean) => {
        setOpen(next);
        if (!next) {
            reset();
            clearErrors();
        }
    };

    return (
        <div className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
            <div>
                <p className="text-sm text-ink-100">Email</p>
                <p className="text-xs text-ink-500">
                    {user.email} · {user.email_verified_at ? "verified" : "not verified"}
                </p>
            </div>
            <Dialog open={open} onOpenChange={changeOpen}>
                <DialogTrigger
                    render={
                        <Button
                            variant="outline"
                            size="xs"
                            className="h-auto border-ink-800 px-3 py-1.5 text-sm font-normal tracking-normal text-ink-300 normal-case hover:bg-ink-900"
                        >
                            Change
                        </Button>
                    }
                />
                <DialogContent className="sm:max-w-sm">
                    <Form onSubmit={handleSubmit} className="grid gap-4">
                        <DialogHeader>
                            <DialogTitle>Change email</DialogTitle>
                            <DialogDescription>
                                Enter your new email and current password. We'll send a verification
                                link to the new address.
                            </DialogDescription>
                        </DialogHeader>
                        <EmailField
                            label="New email"
                            autoFocus
                            value={data.email}
                            onChange={(v) => setData("email", v)}
                            error={errors.email}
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
                            <Button type="submit" disabled={processing}>
                                {processing ? (
                                    <Spinner className="size-4" />
                                ) : (
                                    <MailIcon className="size-4" stroke="currentColor" />
                                )}
                                Change email
                            </Button>
                        </DialogFooter>
                    </Form>
                </DialogContent>
            </Dialog>
        </div>
    );
};
