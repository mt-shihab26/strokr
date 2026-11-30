import type { getUser } from "@/server/auth/session";

import { redirect } from "@tanstack/react-router";

type TUser = NonNullable<Awaited<ReturnType<typeof getUser>>>;
type TOptions = { context: { user: TUser | null } };

export const accessGuest = ({ context }: TOptions) => {
    if (context.user) throw redirect({ to: "/" });
    return { user: null };
};

export const accessProtected = ({ context }: TOptions) => {
    return { user: context.user };
};

export const accessPrivate = ({ context }: TOptions) => {
    if (!context.user) throw redirect({ to: "/login" });
    return { user: context.user };
};
