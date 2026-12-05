import { usePage } from "@inertiajs/react";

export const useUser = () => {
    const user = usePage().props.user ?? null;

    return { user };
};
