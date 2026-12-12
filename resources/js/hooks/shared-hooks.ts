import { usePage } from "@inertiajs/react";
import { keys } from "@/lib/keys";
import { isServer } from "@/lib/utils";

export const useUser = () => {
    const { user } = usePage().props.shared;

    return { user };
};

export const useSetting = () => {
    const { user, setting } = usePage().props.shared;

    if (user || isServer()) return { setting };

    try {
        const saved = JSON.parse(localStorage.getItem(keys.settings) ?? "{}");

        return { setting: { ...setting, ...saved } };
    } catch {
        return { setting };
    }
};
