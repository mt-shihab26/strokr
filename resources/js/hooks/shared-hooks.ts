import { usePage } from "@inertiajs/react";
import { getClientSavedSettings } from "@/hooks/use-settings";

export const useUser = () => {
    const { user } = usePage().props.shared;

    return { user };
};

export const useSetting = () => {
    const { user } = useUser();
    const { setting: shared } = usePage().props.shared;

    const saved = user ? null : getClientSavedSettings();
    const setting = saved ? { ...shared, ...saved } : shared;

    return { setting };
};
