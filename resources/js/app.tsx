import "@css/app.css";

import { createInertiaApp, router } from "@inertiajs/react";
import { env } from "@/lib/env";
import { useThemeStore } from "@/stores/theme-store";

import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/elements/toast";

useThemeStore.getState().init();

void createInertiaApp({
    title: (title) => (title ? `${title} — ${env.APP_NAME}` : env.APP_NAME),
    serverHead: true,
    progress: { color: "#F53003" },
    withApp: (app) => (
        <TooltipProvider>
            {app}
            <Toaster position="top-center" />
        </TooltipProvider>
    ),
});

if (env.DEV && typeof document !== "undefined") {
    document.addEventListener("laravel:restarted", (event) => {
        event.preventDefault();
        router.reload();
    });
}
