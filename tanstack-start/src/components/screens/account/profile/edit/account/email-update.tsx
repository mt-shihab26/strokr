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

import type { TEmailInput } from "@/rules/email";

import { useState } from "react";
import { useRouteContext, useRouter, useSearch } from "@tanstack/react-router";
import { useForm } from "@/hooks/use-form";
import { changeEmail } from "@/actions/profile/email";
import { validateEmail } from "@/rules/email";
import { messages } from "@/rules/messages";

import { Button } from "@/components/ui/button";
import { EmailField } from "@/components/elements/email-field";

const linkErrors: Record<string, string> = {
    TOKEN_EXPIRED: "That link has expired. Request a new one.",
    EMAIL_TAKEN: messages.emailTaken,
};

export const EmailUpdate = () => {
    const router = useRouter();

    const { user } = useRouteContext({ from: "/_account/profile/edit" });
    const { error: linkError } = useSearch({ from: "/_account/profile/edit" });

    const [open, setOpen] = useState(false);
    const [sentTo, setSentTo] = useState<string>();

    const { data, setData, errors, processing, submit, reset } = useForm<TEmailInput>(
        { email: "" },
        {
            validate: validateEmail,
            submit: (data) => changeEmail({ data }),
            onSuccess: async () => {
                setSentTo(user.email_verified ? data.email.trim() : undefined);
                setOpen(false);
                reset();
                await router.invalidate();
            },
        },
    );

    const changeOpen = (next: boolean) => {
        setOpen(next);
        if (!next) reset();
    };

    return (
        <div className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
            <div>
                <p className="text-sm text-ink-100">Email</p>
                <p className="text-xs text-ink-500">
                    {user.email} · {user.email_verified ? "verified" : "not verified"}
                </p>
                {sentTo && (
                    <p role="status" className="mt-1 text-xs text-ink-400">
                        We sent a link to <span className="text-ink-100">{sentTo}</span>. Open it to
                        finish the change.
                    </p>
                )}
                {linkError && !sentTo && (
                    <p role="alert" className="mt-1 text-xs text-rose-400">
                        {linkErrors[linkError] ?? "That link is invalid. Request a new one."}
                    </p>
                )}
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
                    <form method="post" noValidate onSubmit={submit} className="grid gap-4">
                        <DialogHeader>
                            <DialogTitle>Change email</DialogTitle>
                            <DialogDescription>
                                {user.email_verified
                                    ? "We'll send a link to the new address. Your email changes when you open it."
                                    : "Your email changes right away. We'll send a link to verify the new address."}
                            </DialogDescription>
                        </DialogHeader>
                        <EmailField
                            label="New email"
                            autoFocus
                            value={data.email}
                            onChange={(event) => setData("email", event.target.value)}
                            error={errors.email}
                        />
                        {errors.form && (
                            <p role="alert" className="text-xs text-rose-400">
                                {errors.form}
                            </p>
                        )}
                        <DialogFooter>
                            <DialogClose render={<Button variant="outline">Cancel</Button>} />
                            <Button type="submit" disabled={processing}>
                                {processing ? "Saving…" : "Change email"}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
};
