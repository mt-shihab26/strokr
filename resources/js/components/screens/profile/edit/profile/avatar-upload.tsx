import type { TUser } from "@/types/models";

import { useRef } from "react";
import { useForm } from "@inertiajs/react";
import { getInitials, getPublicFile } from "@/lib/utils";
import { routes } from "@/lib/routes";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Trash2Icon, UploadIcon } from "lucide-react";

const imageTypes = ["image/png", "image/jpeg", "image/webp"];

export const AvatarUpload = ({ user }: { user: TUser }) => {
    const inputRef = useRef<HTMLInputElement>(null);

    const upload = useForm<{ avatar: File | null }>({ avatar: null });
    const remove = useForm({});

    const busy = upload.processing || remove.processing;

    const pick = () => inputRef.current?.click();

    const handleUpload = (avatar: File) => {
        upload.transform(() => ({ avatar }));
        upload.patch(routes.profile_avatar, {
            preserveScroll: true,
            forceFormData: true,
            onFinish: () => upload.reset(),
        });
    };

    const handleRemove = () => {
        remove.delete(routes.profile_avatar, { preserveScroll: true });
    };

    return (
        <div className="mt-6 flex flex-wrap items-center gap-5">
            <div className="group relative">
                <Avatar className="size-20 after:hidden">
                    {user.avatar && (
                        <AvatarImage src={getPublicFile(user.avatar)} alt={user.username} />
                    )}
                    <AvatarFallback className="bg-linear-to-br from-primary/80 to-ink-700 font-mono text-2xl font-bold text-ink-950">
                        {getInitials(user.username)}
                    </AvatarFallback>
                </Avatar>
                <button
                    type="button"
                    onClick={pick}
                    disabled={busy}
                    className="absolute inset-0 grid place-items-center bg-ink-950/70 text-xs text-ink-100 opacity-0 group-hover:opacity-100"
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
                        onChange={(e) => {
                            const avatar = e.target.files?.[0];
                            e.target.value = "";
                            if (avatar) handleUpload(avatar);
                        }}
                    />
                    <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        onClick={pick}
                        disabled={busy}
                        className="h-auto border-ink-800 px-3 py-1.5 text-sm font-normal tracking-normal text-ink-300 normal-case hover:bg-ink-900"
                    >
                        {upload.processing ? (
                            <Spinner className="size-4" />
                        ) : (
                            <UploadIcon className="size-4" />
                        )}
                        Upload avatar
                    </Button>
                    {user.avatar && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="xs"
                            onClick={handleRemove}
                            disabled={busy}
                            className="h-auto px-3 py-1.5 text-sm font-normal tracking-normal text-ink-500 normal-case hover:bg-transparent hover:text-rose-400"
                        >
                            {remove.processing ? (
                                <Spinner className="size-4" />
                            ) : (
                                <Trash2Icon className="size-4" />
                            )}
                            Remove
                        </Button>
                    )}
                </div>
                {upload.errors.avatar && (
                    <p className="text-xs text-rose-400">{upload.errors.avatar}</p>
                )}
            </div>
        </div>
    );
};
