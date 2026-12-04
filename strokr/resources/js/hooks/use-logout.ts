import { router } from "@inertiajs/react";

export const useLogout = () => {
    return () => router.post("/logout");
};
