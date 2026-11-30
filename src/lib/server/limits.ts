const minute = 60_000;
const hour = 60 * minute;

export type TLimit = { limit: number; window: number };

export const limits = {
    loginEmail: { limit: 10, window: 15 * minute },
    loginIp: { limit: 30, window: 15 * minute },
    signupIp: { limit: 5, window: hour },
    forgotPasswordEmail: { limit: 3, window: hour },
    forgotPasswordIp: { limit: 10, window: hour },
    verifyEmailMinute: { limit: 1, window: minute },
    verifyEmailHour: { limit: 5, window: hour },
    profileUpdate: { limit: 20, window: 10 * minute },
    photoUpload: { limit: 10, window: 10 * minute },
} satisfies Record<string, TLimit>;
