import type {
    TSettingCaret,
    TSettingDailyGoal,
    TSettingDuration,
    TSettingErrorSound,
    TSettingFocusMode,
    TSettingFontSize,
    TSettingKeySound,
    TSettingLanguage,
    TSettingLayout,
    TSettingLiveStats,
    TSettingMode,
    TSettingQuickRestart,
    TSettingReminder,
    TSettingStopOnError,
    TSettingTargetSpeed,
    TSettingVolume,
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
    stop_on_error: TSettingStopOnError;
    quick_restart: TSettingQuickRestart;
    live_stats: TSettingLiveStats;
    focus_mode: TSettingFocusMode;
    font_size: TSettingFontSize;
    caret: TSettingCaret;
    daily_goal: TSettingDailyGoal;
    target_speed: TSettingTargetSpeed;
    reminder: TSettingReminder;
    key_sound: TSettingKeySound;
    error_sound: TSettingErrorSound;
    volume: TSettingVolume;
    created_at: string;
    updated_at: string;
};
