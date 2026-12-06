export type TUser = {
    id: number;
    username: string;
    email: string;
    email_verified_at: string | null;
    show_on_leaderboard: boolean;
    created_at: string;
    updated_at: string;
    avatar?: string;
};
