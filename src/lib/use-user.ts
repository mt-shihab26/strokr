import { useRouteContext } from "@tanstack/react-router";
import type { getUser } from "@/server/auth/session";
import type { TAccess } from "@/lib/routes";

type TUser = Awaited<ReturnType<typeof getUser>>;

export function useUser(access: "private"): NonNullable<TUser>;
export function useUser(access?: TAccess): TUser;
export function useUser(access?: TAccess) {
    const { user } = useRouteContext({ from: "__root__" });

    if (access === "private" && !user) {
        throw new Error("useUser('private') called without an authenticated user");
    }

    return user;
}
