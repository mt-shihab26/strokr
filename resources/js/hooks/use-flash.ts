import { toast } from "@/components/elements/toast";
import { usePage } from "@inertiajs/react";
import { useEffect } from "react";

export const useFlash = () => {
    const { flash } = usePage().props.shared;

    useEffect(() => {
        if (flash.success) {
            toast.add({ type: "success", title: flash.success });
        }

        if (flash.error) {
            toast.add({ type: "error", title: flash.error });
        }

        if (flash.info) {
            toast.add({ type: "info", title: flash.info });
        }
    }, [flash]);
};
