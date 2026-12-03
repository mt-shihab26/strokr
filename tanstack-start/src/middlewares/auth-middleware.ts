import { createMiddleware } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { authServer } from "@/lib/server/auth-server";

export const authMiddleware = createMiddleware({ type: "function" }).server(async ({ next }) => {
    const session = await authServer.api.getSession({ headers: getRequestHeaders() });
    if (!session) throw new Error("Not signed in");
    return next({ context: { user: session.user } });
});
