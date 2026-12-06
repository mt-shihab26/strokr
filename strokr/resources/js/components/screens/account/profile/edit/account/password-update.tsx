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

import type { TPasswordInput } from "@/types/password";

import { useState } from "react";
import { useLoaderData, useRouter } from "@tanstack/react-router";
import { formatDistanceToNow } from "date-fns";
import { useForm } from "@/hooks/use-form";
import { changePassword } from "@/actions/profile/password";
import { validatePassword } from "@/rules/password";

import { Button } from "@/components/ui/button";
import { PasswordField } from "@/components/elements/password-field";

export const PasswordUpdate = () => {
    const router = useRouter();

    const { passwordUpdatedAt } = useLoaderData({ from: "/_account/profile/edit" });

    const [open, setOpen] = useState(false);
    const [changed, setChanged] = useState(false);

    const { data, setData, errors, processing, submit, reset } = useForm<TPasswordInput>(
        { current: "", password: "", confirm: "" },
        {
            validate: validatePassword,
            submit: (data) => changePassword({ data }),
            onSuccess: async () => {
                setChanged(true);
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
                <p className="text-sm text-ink-100">Password</p>
                <p className="text-xs text-ink-500">
                    {passwordUpdatedAt
                        ? `Last changed ${formatDistanceToNow(passwordUpdatedAt, { addSuffix: true })}`
                        : "No password set"}
                </p>
                {changed && (
                    <p role="status" className="mt-1 text-xs text-emerald-400">
                        Password changed. Other devices were signed out.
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
                            Update
                        </Button>
                    }
                />
                <DialogContent className="sm:max-w-sm">
                    <form method="post" noValidate onSubmit={submit} className="grid gap-4">
                        <DialogHeader>
                            <DialogTitle>Change password</DialogTitle>
                            <DialogDescription>
                                You'll stay signed in here. Other devices will be signed out.
                            </DialogDescription>
                        </DialogHeader>
                        <PasswordField
                            label="Current password"
                            name="current"
                            autoComplete="current-password"
                            autoFocus
                            value={data.current}
                            onChange={(event) => setData("current", event.target.value)}
                            error={errors.current}
                        />
                        <PasswordField
                            label="New password"
                            name="password"
                            autoComplete="new-password"
                            value={data.password}
                            onChange={(event) => setData("password", event.target.value)}
                            error={errors.password}
                        />
                        <PasswordField
                            label="Confirm new password"
                            name="confirm"
                            autoComplete="new-password"
                            value={data.confirm}
                            onChange={(event) => setData("confirm", event.target.value)}
                            error={errors.confirm}
                        />
                        {errors.form && (
                            <p role="alert" className="text-xs text-rose-400">
                                {errors.form}
                            </p>
                        )}
                        <DialogFooter>
                            <DialogClose render={<Button variant="outline">Cancel</Button>} />
                            <Button type="submit" disabled={processing}>
                                {processing ? "Saving…" : "Change password"}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
};
