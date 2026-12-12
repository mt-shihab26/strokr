import type { TSetting } from "@/types/models";

import { router, usePage } from "@inertiajs/react";
import { useState } from "react";
import { useSetting, useUser } from "@/hooks/shared-hooks";
import { keys } from "@/lib/keys";
import { routes } from "@/lib/routes";

export type TSettingValues = Omit<TSetting, "id" | "user_id" | "created_at" | "updated_at">;

export const clearClientSavedSettings = () => {
    localStorage.removeItem(keys.settings);
};

export const useSettings = () => {
    const { user } = useUser();
    const { setting } = useSetting();

    const { shared } = usePage().props;

    const [data, setData] = useState<TSettingValues>(setting);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const handle = <K extends keyof TSettingValues>(key: K, value: TSettingValues[K]) => {
        const next = { ...data, [key]: value };

        setData(next);

        if (!user) {
            localStorage.setItem(keys.settings, JSON.stringify(next));
            return;
        }

        router.patch(routes.settings, next, {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => setErrors({}),
            onError: (errors) => {
                setData(data);
                setErrors(errors);
            },
        });
    };

    const reset = () => {
        setErrors({});

        if (!user) {
            clearClientSavedSettings();
            setData(shared.setting);
            return;
        }

        router.delete(routes.settings, {
            preserveScroll: true,
            onSuccess: (page) => setData(page.props.shared.setting),
        });
    };

    return { data, errors, handle, reset };
};
