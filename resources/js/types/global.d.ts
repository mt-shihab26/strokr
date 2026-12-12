import type { TSetting, TUser } from "./models";

declare module "@inertiajs/core" {
    export interface InertiaConfig {
        sharedPageProps: {
            shared: {
                name: string;
                status: string;
                user: TUser | null;
                setting: TSetting;
                flash: {
                    success: string | null;
                    error: string | null;
                    info: string | null;
                };
            };
        };
    }
}
