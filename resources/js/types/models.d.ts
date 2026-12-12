import type {
    TSettingDuration,
    TSettingLanguage,
    TSettingLayout,
    TSettingMode,
    TSettingWordCount,
} from "@/types/enums";

export type TUser = {
    id: string;
    username: string;
    email: string;
    email_verified_at: string | null;
    show_on_leaderboard: boolean;
    public_profile: boolean;
    show_history: boolean;
    avatar: string | null;
    bio: string | null;
    keyboard: string | null;
    created_at: string;
    updated_at: string;
};

export type TSetting = {
    id: string;
    user_id: string;
    mode: TSettingMode;
    duration: TSettingDuration;
    words: TSettingWordCount;
    language: TSettingLanguage;
    layout: TSettingLayout;
    created_at: string;
    updated_at: string;
};
