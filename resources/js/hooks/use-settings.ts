import type { TSetting } from "@/types/models";

import { router, usePage } from "@inertiajs/react";
import { useState } from "react";
import { useSetting, useUser } from "@/hooks/shared-hooks";
import { keys } from "@/lib/keys";
import { routes } from "@/lib/routes";
import { isServer } from "@/lib/utils";

type TSettings = Omit<TSetting, "id" | "user_id" | "created_at" | "updated_at">;

export const getClientSavedSettings = (): Partial<TSettings> | null => {
    if (isServer()) return null;
    return JSON.parse(localStorage.getItem(keys.settings) ?? "null");
};

export const clearClientSavedSettings = () => {
    localStorage.removeItem(keys.settings);
};

export const useSettings = () => {
    const { user } = useUser();
    const { setting } = useSetting();
    const { setting: defaults } = usePage().props.shared;

    const [data, setData] = useState<TSettings>(setting);
    const [errors, setErrors] = useState<Partial<Record<keyof TSettings, string>>>({});

    const handle = <K extends keyof TSettings>(key: K, value: TSettings[K]) => {
        const next = { ...data, [key]: value };

        setData(next);

        if (!user) {
            localStorage.setItem(keys.settings, JSON.stringify(next));
            return;
        }

        router.patch(
            routes.settings,
            {
                value,
            },
            {
                preserveScroll: true,
                preserveState: true,
                onError: (errors) => setErrors((c) => ({ ...c, [key]: errors.value })),
                onSuccess: () => setErrors((c) => ({ ...c, [key]: undefined })),
            },
        );
    };

    const reset = () => {
        setErrors({});

        if (!user) {
            clearClientSavedSettings();
            setData(defaults);
            return;
        }

        router.delete(routes.settings, {
            preserveScroll: true,
        });
    };

    return { data, errors, handle, reset };
};
