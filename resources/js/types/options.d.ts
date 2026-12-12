import type {
    TSettingCaret,
    TSettingDuration,
    TSettingFocusMode,
    TSettingFontSize,
    TSettingLanguage,
    TSettingLayout,
    TSettingLiveStats,
    TSettingMode,
    TSettingQuickRestart,
    TSettingStopOnError,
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
};
