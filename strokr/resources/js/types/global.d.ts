import type { TUser } from "./models";

declare module "@inertiajs/core" {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            status: string;
            user: TUser | null;
        };
    }
}
