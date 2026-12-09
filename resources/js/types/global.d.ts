import type { TUser } from "./models";

declare module "@inertiajs/core" {
    export interface InertiaConfig {
        sharedPageProps: {
            shared: {
                name: string;
                status: string;
                auth: {
                    user: TUser | null;
                };
                flash: {
                    success: string | null;
                    error: string | null;
                    info: string | null;
                };
            };
        };
    }
}
