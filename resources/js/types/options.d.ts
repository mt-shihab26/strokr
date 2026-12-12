import type {
    TSettingCaret,
    TSettingDailyGoal,
    TSettingDuration,
    TSettingFocusMode,
    TSettingFontSize,
    TSettingLanguage,
    TSettingLayout,
    TSettingLiveStats,
    TSettingMode,
    TSettingQuickRestart,
    TSettingReminder,
    TSettingStopOnError,
    TSettingTargetSpeed,
    TSettingWordCount,
} from "@/types/enums";

export type TSettingOptions = {
    modes: TSettingMode[];
    durations: TSettingDuration[];
    word_counts: TSettingWordCount[];
    languages: TSettingLanguage[];
    layouts: TSettingLayout[];
    stop_on_errors: TSettingStopOnError[];
    quick_restarts: TSettingQuickRestart[];
    live_stats: TSettingLiveStats[];
    focus_modes: TSettingFocusMode[];
    font_sizes: TSettingFontSize[];
    carets: TSettingCaret[];
    daily_goals: TSettingDailyGoal[];
    target_speeds: TSettingTargetSpeed[];
    reminders: TSettingReminder[];
};
