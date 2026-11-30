import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { authServer } from "@/lib/server/auth-server";

export const getUser = createServerFn({ method: "GET" }).handler(async () => {
    const session = await authServer.api.getSession({ headers: getRequestHeaders() });
    if (!session) return null;
    const { user } = session;
    return {
        id: user.id,
        username: user.name,
        email: user.email,
        email_verified: user.emailVerified,
        image: user.image ?? null,
        bio: user.bio ?? null,
        keyboard: user.keyboard ?? null,
        country: user.country ?? null,
        show_on_leaderboard: user.showOnLeaderboard,
        created_at: user.createdAt,
        updated_at: user.updatedAt,
    };
});
