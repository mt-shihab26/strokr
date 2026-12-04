import { usePage } from "@inertiajs/react";

export const useUser = () => {
    return usePage().props.auth?.user ?? null;
};
