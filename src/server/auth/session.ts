import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { authServer } from "@/lib/auth-server";

export const getUser = createServerFn({ method: "GET" }).handler(async () => {
    const session = await authServer.api.getSession({ headers: getRequestHeaders() });
    if (!session) return null;
    const { name, ...user } = session.user;
    return { ...user, username: name };
});
