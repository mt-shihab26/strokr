import { toast } from "@/components/ui/toast";
import { usePage } from "@inertiajs/react";
import { useEffect } from "react";

export const useFlash = () => {
    const { success, error, info } = usePage().props.shared.flash;

    useEffect(() => {
        if (success) {
            toast.add({ type: "success", title: success });
        }
    }, [success]);

    useEffect(() => {
        if (error) {
            toast.add({ type: "error", title: error });
        }
    }, [error]);

    useEffect(() => {
        if (info) {
            toast.add({ type: "info", title: info });
        }
    }, [info]);
};
