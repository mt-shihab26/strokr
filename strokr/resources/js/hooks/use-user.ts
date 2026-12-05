import { usePage } from "@inertiajs/react";

export const useUser = () => {
    const { user } = usePage().props.shared.auth;

    return { user };
};
