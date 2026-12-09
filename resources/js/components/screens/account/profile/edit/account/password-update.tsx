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

import { useState } from "react";
import { useForm } from "@inertiajs/react";
import { routes } from "@/lib/routes";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { KeyIcon } from "@/components/icons/key-icon";
import { Form } from "@/components/elements/form";
import { PasswordField } from "@/components/elements/password-field";

export const PasswordUpdate = () => {
    const [open, setOpen] = useState(false);
    const [visible, setVisible] = useState(false);

    const { data, setData, patch, errors, processing, reset, clearErrors } = useForm({
        current_password: "",
        password: "",
        password_confirmation: "",
    });

    const handleSubmit = () => {
        patch(routes.profile_password, {
            preserveScroll: true,
            onSuccess: () => changeOpen(false),
            onFinish: () => reset(),
        });
    };

    const changeOpen = (next: boolean) => {
        setOpen(next);
        if (!next) {
            reset();
            setVisible(false);
            clearErrors();
        }
    };

    return (
        <div className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
            <div>
                <p className="text-sm text-ink-100">Password</p>
                <p className="text-xs text-ink-500">••••••••</p>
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
                    <Form onSubmit={handleSubmit} className="grid gap-4">
                        <DialogHeader>
                            <DialogTitle>Change password</DialogTitle>
                            <DialogDescription>
                                You'll stay signed in here. Other devices will be signed out.
                            </DialogDescription>
                        </DialogHeader>
                        <PasswordField
                            label="Current password"
                            name="current_password"
                            autoComplete="current-password"
                            autoFocus
                            value={data.current_password}
                            onChange={(v) => setData("current_password", v)}
                            visible={visible}
                            onVisibleChange={setVisible}
                            error={errors.current_password}
                        />
                        <PasswordField
                            label="New password"
                            name="password"
                            autoComplete="new-password"
                            value={data.password}
                            onChange={(v) => setData("password", v)}
                            visible={visible}
                            onVisibleChange={setVisible}
                            error={errors.password}
                        />
                        <PasswordField
                            label="Confirm new password"
                            name="password_confirmation"
                            autoComplete="new-password"
                            value={data.password_confirmation}
                            onChange={(v) => setData("password_confirmation", v)}
                            visible={visible}
                            onVisibleChange={setVisible}
                            error={errors.password_confirmation}
                        />
                        <DialogFooter>
                            <DialogClose render={<Button variant="outline">Cancel</Button>} />
                            <Button type="submit" disabled={processing}>
                                {processing ? (
                                    <Spinner className="size-4" />
                                ) : (
                                    <KeyIcon className="size-4" stroke="currentColor" />
                                )}
                                Change password
                            </Button>
                        </DialogFooter>
                    </Form>
                </DialogContent>
            </Dialog>
        </div>
    );
};
