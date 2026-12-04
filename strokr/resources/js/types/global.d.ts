import type { TUser } from "./models";

declare module "@inertiajs/core" {
    export interface InertiaConfig {
        sharedPageProps: {
            auth?: { user: TUser | null };
        };
    }
}
