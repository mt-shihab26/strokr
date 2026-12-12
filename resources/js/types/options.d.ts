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

export type TSettingOptions = {
    mode: TSettingMode[];
    duration: TSettingDuration[];
    words: TSettingWordCount[];
    language: TSettingLanguage[];
    layout: TSettingLayout[];
    stop_on_error: TSettingStopOnError[];
    quick_restart: TSettingQuickRestart[];
    live_stats: TSettingLiveStats[];
    focus_mode: TSettingFocusMode[];
    font_size: TSettingFontSize[];
    caret: TSettingCaret[];
    daily_goal: TSettingDailyGoal[];
    target_speed: TSettingTargetSpeed[];
    reminder: TSettingReminder[];
    key_sound: TSettingKeySound[];
    error_sound: TSettingErrorSound[];
    volume: TSettingVolume[];
};
