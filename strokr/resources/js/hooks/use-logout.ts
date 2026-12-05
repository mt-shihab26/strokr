import { router } from "@inertiajs/react";

export const useLogout = () => {
    const logout = () => router.post("/logout");

    return { logout };
};
