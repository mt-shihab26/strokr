import { toast } from "@/components/ui/toast";
import { usePage } from "@inertiajs/react";
import { useEffect } from "react";

export const useFlash = () => {
    const { success, error, info } = usePage().props.shared.flash;

    useEffect(() => {
        toast.add({ type: "success", title: success });
    }, [success]);

    useEffect(() => {
        toast.add({ type: "error", title: error });
    }, [error]);

    useEffect(() => {
        toast.add({ type: "info", title: info });
    }, [info]);
};
