import "@css/app.css";

import { createInertiaApp, router } from "@inertiajs/react";

import { TooltipProvider } from "@/components/ui/tooltip";

void createInertiaApp({
    serverHead: true,
    progress: {
        color: "#F53003",
    },
    withApp: (app) => <TooltipProvider>{app}</TooltipProvider>,
});

if (import.meta.env.DEV && typeof document !== "undefined") {
    document.addEventListener("laravel:restarted", (event) => {
        event.preventDefault();
        router.reload();
    });
}
