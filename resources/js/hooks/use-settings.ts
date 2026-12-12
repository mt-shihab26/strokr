import type { TSetting } from "@/types/models";

import { router } from "@inertiajs/react";
import { useState } from "react";
import { useUser } from "@/hooks/use-user";
import { keys } from "@/lib/keys";
import { routes } from "@/lib/routes";
import { isServer } from "@/lib/utils";

type TSettings = Pick<TSetting, "mode" | "duration" | "words" | "language" | "layout">;

export const useSettings = (setting: TSetting) => {
    const { user } = useUser();

    const defaultData = () => {
        if (user || isServer()) return setting;
        const saved = localStorage.getItem(keys.settings);
        return saved ? { ...setting, ...JSON.parse(saved) } : setting;
    };

    const [data, setData] = useState<TSettings>(defaultData);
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

    return { data, errors, handle };
};
