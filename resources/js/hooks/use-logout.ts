import { router } from "@inertiajs/react";
import { routes } from "@/lib/routes";

export const useLogout = () => {
    const logout = () => router.post(routes.logout);

    return { logout };
};
