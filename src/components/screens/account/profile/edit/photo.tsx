import { useRef } from "react";
import { useRouteContext, useRouter } from "@tanstack/react-router";
import { getInitials } from "@/lib/utils";
import { imageTypes, validatePhoto } from "@/validations/photo";
import { useForm } from "@/hooks/use-form";
import { removePhoto, uploadPhoto } from "@/actions/profile/photo";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export const Photo = () => {
    const router = useRouter();
    const inputRef = useRef<HTMLInputElement>(null);

    const { user } = useRouteContext({ from: "/_account/profile/edit" });

    const upload = useForm<{ photo: File | null }>(
        {
            photo: null,
        },
        {
            validate: validatePhoto,
            submit: ({ photo }) => {
                const data = new FormData();
                data.append("photo", photo!);
                return uploadPhoto({ data });
            },
            onSuccess: () => router.invalidate(),
        },
    );

    const remove = useForm(
        {},
        {
            submit: () => removePhoto(),
            onSuccess: () => router.invalidate(),
        },
    );

    const busy = upload.processing || remove.processing;
    const error = upload.errors.photo ?? upload.errors.form ?? remove.errors.form;

    const pick = () => inputRef.current?.click();

    return (
        <div className="mt-6 flex flex-wrap items-center gap-5">
            <div className="group relative">
                <Avatar className="size-20 after:hidden">
                    {user.image && <AvatarImage src={user.image} alt={user.username} />}
                    <AvatarFallback className="bg-linear-to-br from-primary/80 to-ink-700 font-mono text-2xl font-bold text-ink-950">
                        {getInitials(user.username)}
                    </AvatarFallback>
                </Avatar>
                <button
                    type="button"
                    onClick={pick}
                    disabled={busy}
                    className="absolute inset-0 grid place-items-center rounded-full bg-ink-950/70 text-xs text-ink-100 opacity-0 group-hover:opacity-100"
                >
                    Change
                </button>
            </div>
            <div className="flex flex-col gap-2">
                <div className="flex gap-2">
                    <input
                        ref={inputRef}
                        type="file"
                        accept={imageTypes.join(",")}
                        className="hidden"
                        onChange={(event) => {
                            const photo = event.target.files?.[0];
                            event.target.value = "";
                            if (photo) void upload.submit({ photo });
                        }}
                    />
                    <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        onClick={pick}
                        disabled={busy}
                        className="h-auto rounded-lg border-ink-800 px-3 py-1.5 text-sm font-normal tracking-normal text-ink-300 normal-case hover:bg-ink-900"
                    >
                        {upload.processing ? "Uploading…" : "Upload photo"}
                    </Button>
                    {user.image && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="xs"
                            onClick={() => void remove.submit()}
                            disabled={busy}
                            className="h-auto rounded-lg border-ink-800 px-3 py-1.5 text-sm font-normal tracking-normal text-ink-300 text-ink-500 normal-case hover:bg-ink-900 hover:bg-transparent hover:text-rose-400"
                        >
                            {remove.processing ? "Removing…" : "Remove"}
                        </Button>
                    )}
                </div>
                {error && <p className="text-xs text-rose-400">{error}</p>}
            </div>
        </div>
    );
};
