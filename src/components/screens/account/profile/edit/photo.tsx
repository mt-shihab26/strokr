import { useRef, useState } from "react";
import { useRouteContext, useRouter } from "@tanstack/react-router";
import { getInitials } from "@/lib/utils";
import { removePhoto, uploadPhoto } from "@/server/profile/photo";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export const Photo = () => {
    const router = useRouter();
    const inputRef = useRef<HTMLInputElement>(null);

    const { user } = useRouteContext({ from: "/_account/profile/edit" });

    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string>();

    const pick = () => inputRef.current?.click();

    const run = async (action: () => Promise<string | undefined>) => {
        setBusy(true);
        setError(undefined);
        try {
            setError(await action());
            await router.invalidate();
        } catch {
            setError("Something went wrong. Try again.");
        } finally {
            setBusy(false);
        }
    };

    const upload = (file: File) =>
        run(async () => {
            const data = new FormData();
            data.append("photo", file);
            const result = await uploadPhoto({ data });
            return result.ok ? undefined : result.error;
        });

    const remove = () =>
        run(async () => {
            await removePhoto();
            return undefined;
        });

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
                        accept="image/png,image/jpeg,image/webp"
                        className="hidden"
                        onChange={(event) => {
                            const file = event.target.files?.[0];
                            event.target.value = "";
                            if (file) void upload(file);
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
                        {busy ? "Uploading…" : "Upload photo"}
                    </Button>
                    {user.image && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="xs"
                            onClick={remove}
                            disabled={busy}
                            className="h-auto rounded-lg border-ink-800 px-3 py-1.5 text-sm font-normal tracking-normal text-ink-300 text-ink-500 normal-case hover:bg-ink-900 hover:bg-transparent hover:text-rose-400"
                        >
                            Remove
                        </Button>
                    )}
                </div>
                {error && <p className="text-xs text-rose-400">{error}</p>}
            </div>
        </div>
    );
};
