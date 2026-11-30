import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { APIError } from "better-auth/api";
import { authServer } from "@/lib/server/auth-server";
import { limits } from "@/lib/server/limits";
import { getIP, isRateLimited } from "@/lib/server/rate-limit";
import { isUsernameTaken } from "@/models/users";
import { signupSchema, type TSignupInput } from "@/validations/signup";
import { messages } from "@/validations/messages";
import type { TResult } from "@/validations/validate";

export const signup = createServerFn({ method: "POST" })
    .validator(signupSchema)
    .handler(async ({ data }): Promise<TResult<TSignupInput>> => {
        if (isRateLimited(`signup:${getIP()}`, limits.signupIp)) {
            return { ok: false, errors: { form: "Too many sign ups. Try again later." } };
        }

        if (await isUsernameTaken(data.username)) {
            return { ok: false, errors: { username: messages.usernameTaken } };
        }

        try {
            await authServer.api.signUpEmail({
                body: {
                    name: data.username,
                    email: data.email,
                    password: data.password,
                    showOnLeaderboard: data.showOnLeaderboard,
                    callbackURL: "/verify-email",
                },
                headers: getRequestHeaders(),
            });
            return { ok: true };
        } catch (error) {
            if (error instanceof APIError && error.body?.code?.startsWith("USER_ALREADY_EXISTS")) {
                return {
                    ok: false,
                    errors: { email: "An account with this email already exists." },
                };
            }
            throw error;
        }
    });
