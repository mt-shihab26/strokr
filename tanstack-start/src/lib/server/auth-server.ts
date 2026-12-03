import { APIError } from "better-auth/api";

import { createAuthMiddleware } from "better-auth/api";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { tanstackStartCookies } from "better-auth/tanstack-start";
import { db } from "./db";
import { envServer } from "./env-server";
import { minPasswordLength } from "@/lib/password";
import { enqueue } from "./queue";
import { deleteFilesFor } from "./files";
import { usernamePattern } from "@/rules/fields";
import { messages } from "@/rules/messages";
import { findUserIdByEmail, isUsernameTaken } from "@/models/users";
import { verificationEmail } from "@/mails/verification";
import { changeEmailEmail } from "@/mails/change-email";
import { resetPasswordEmail } from "@/mails/reset-password";

import * as schema from "@/schemas";

const httpPaths = ["/get-session", "/sign-out", "/verify-email"];

const isEmailChange = (token: string) => {
    try {
        const payload = JSON.parse(Buffer.from(token.split(".")[1], "base64url").toString());
        return payload.requestType === "change-email-verification";
    } catch {
        return false;
    }
};

const checkUsername = async (username: unknown, exceptId?: string) => {
    if (typeof username !== "string" || !usernamePattern.test(username)) {
        throw new APIError("BAD_REQUEST", { message: messages.usernameFormat });
    }
    if (await isUsernameTaken(username, exceptId)) {
        throw new APIError("BAD_REQUEST", { message: messages.usernameTaken });
    }
};

export const authServer = betterAuth({
    secret: envServer.AUTH_SECRET,
    baseURL: envServer.APP_URL,
    database: drizzleAdapter(db, {
        provider: "sqlite",
        schema,
        usePlural: true,
    }),
    emailAndPassword: {
        enabled: true,
        minPasswordLength,
        resetPasswordTokenExpiresIn: 30 * 60,
        revokeSessionsOnPasswordReset: true,
        sendResetPassword: async ({ user, token }) => {
            const url = `${envServer.APP_URL}/reset-password/${token}`;
            await enqueue("email", await resetPasswordEmail(user.email, url));
        },
    },
    emailVerification: {
        sendOnSignUp: true,
        autoSignInAfterVerification: true,
        expiresIn: 24 * 60 * 60,
        sendVerificationEmail: async ({ user, url, token }) => {
            const mail = isEmailChange(token) ? changeEmailEmail : verificationEmail;
            await enqueue("email", await mail(user.email, url));
        },
    },
    user: {
        changeEmail: {
            enabled: true,
            updateEmailWithoutVerification: true,
        },
        fields: {
            name: "username",
            createdAt: "created_at",
            updatedAt: "updated_at",
            emailVerified: "email_verified",
        },
        additionalFields: {
            showOnLeaderboard: {
                type: "boolean",
                fieldName: "show_on_leaderboard",
                defaultValue: true,
                input: true,
            },
            bio: { type: "string", fieldName: "bio", required: false, input: false },
            keyboard: { type: "string", fieldName: "keyboard", required: false, input: false },
            country: { type: "string", fieldName: "country", required: false, input: false },
        },
    },
    session: {
        fields: {
            createdAt: "created_at",
            updatedAt: "updated_at",
            expiresAt: "expires_at",
            ipAddress: "ip_address",
            userAgent: "user_agent",
            userId: "user_id",
        },
    },
    account: {
        fields: {
            createdAt: "created_at",
            updatedAt: "updated_at",
            accountId: "account_id",
            providerId: "provider_id",
            userId: "user_id",
            accessToken: "access_token",
            refreshToken: "refresh_token",
            idToken: "id_token",
            accessTokenExpiresAt: "access_token_expires_at",
            refreshTokenExpiresAt: "refresh_token_expires_at",
        },
    },
    verification: {
        fields: {
            createdAt: "created_at",
            updatedAt: "updated_at",
            expiresAt: "expires_at",
        },
    },
    hooks: {
        before: createAuthMiddleware(async (ctx) => {
            if (ctx.request && !httpPaths.includes(ctx.path)) {
                throw new APIError("NOT_FOUND");
            }
        }),
    },
    databaseHooks: {
        user: {
            create: {
                before: async (user) => {
                    await checkUsername(user.name);
                    return { data: { ...user, image: null } };
                },
            },
            update: {
                before: async (user, ctx) => {
                    const sessionUserId = ctx?.context.session?.user.id;
                    const ownerId =
                        user.email === undefined ? undefined : await findUserIdByEmail(user.email);
                    if (ownerId && ownerId !== sessionUserId) {
                        if (ctx?.path === "/verify-email") {
                            const url = new URL(ctx.query?.callbackURL ?? "/", envServer.APP_URL);
                            url.searchParams.set("error", "EMAIL_TAKEN");
                            throw ctx.redirect(url.toString());
                        }
                        throw new APIError("BAD_REQUEST", { message: messages.emailTaken });
                    }
                    if (user.name === undefined) return;
                    await checkUsername(user.name, sessionUserId);
                },
            },
            delete: {
                after: async (user) => {
                    await deleteFilesFor({ type: "users", id: user.id });
                },
            },
        },
    },
    advanced: {
        ipAddress: {
            ipAddressHeaders: envServer.TRUST_PROXY ? ["x-forwarded-for"] : [],
        },
    },
    plugins: [tanstackStartCookies()],
});
