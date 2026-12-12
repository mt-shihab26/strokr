import type {
    TSettingDuration,
    TSettingLanguage,
    TSettingLayout,
    TSettingMode,
    TSettingWordCount,
} from "@/types/enums";

export type TSettingOptions = {
    modes: TSettingMode[];
    durations: TSettingDuration[];
    word_counts: TSettingWordCount[];
    languages: TSettingLanguage[];
    layouts: TSettingLayout[];
};
