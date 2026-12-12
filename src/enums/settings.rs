use laravel::prelude::Enum;
use serde::{Deserialize, Serialize};

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum SettingMode {
    Time,
    Words,
}

impl SettingMode {
    pub const ALL: [Self; 2] = [Self::Time, Self::Words];
    pub const DEFAULT: Self = Self::Time;

    pub const fn value(self) -> &'static str {
        match self {
            Self::Time => "time",
            Self::Words => "words",
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
pub enum SettingDuration {
    #[serde(rename = "15")]
    Fifteen,
    #[serde(rename = "30")]
    Thirty,
    #[serde(rename = "60")]
    Sixty,
    #[serde(rename = "120")]
    OneHundredTwenty,
}

impl SettingDuration {
    pub const ALL: [Self; 4] = [
        Self::Fifteen,
        Self::Thirty,
        Self::Sixty,
        Self::OneHundredTwenty,
    ];
    pub const DEFAULT: Self = Self::Thirty;

    pub const fn value(self) -> &'static str {
        match self {
            Self::Fifteen => "15",
            Self::Thirty => "30",
            Self::Sixty => "60",
            Self::OneHundredTwenty => "120",
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
pub enum SettingWordCount {
    #[serde(rename = "10")]
    Ten,
    #[serde(rename = "25")]
    TwentyFive,
    #[serde(rename = "50")]
    Fifty,
    #[serde(rename = "100")]
    OneHundred,
}

impl SettingWordCount {
    pub const ALL: [Self; 4] = [Self::Ten, Self::TwentyFive, Self::Fifty, Self::OneHundred];
    pub const DEFAULT: Self = Self::Fifty;

    pub const fn value(self) -> &'static str {
        match self {
            Self::Ten => "10",
            Self::TwentyFive => "25",
            Self::Fifty => "50",
            Self::OneHundred => "100",
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum SettingLanguage {
    English,
    #[serde(rename = "english_1k")]
    EnglishOneThousand,
    Code,
}

impl SettingLanguage {
    pub const ALL: [Self; 3] = [Self::English, Self::EnglishOneThousand, Self::Code];
    pub const DEFAULT: Self = Self::English;

    pub const fn value(self) -> &'static str {
        match self {
            Self::English => "english",
            Self::EnglishOneThousand => "english_1k",
            Self::Code => "code",
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum SettingLayout {
    Qwerty,
    Dvorak,
    Colemak,
}

impl SettingLayout {
    pub const ALL: [Self; 3] = [Self::Qwerty, Self::Dvorak, Self::Colemak];
    pub const DEFAULT: Self = Self::Qwerty;

    pub const fn value(self) -> &'static str {
        match self {
            Self::Qwerty => "qwerty",
            Self::Dvorak => "dvorak",
            Self::Colemak => "colemak",
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum SettingStopOnError {
    Off,
    Letter,
    Word,
}

impl SettingStopOnError {
    pub const ALL: [Self; 3] = [Self::Off, Self::Letter, Self::Word];
    pub const DEFAULT: Self = Self::Off;

    pub const fn value(self) -> &'static str {
        match self {
            Self::Off => "off",
            Self::Letter => "letter",
            Self::Word => "word",
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum SettingQuickRestart {
    Tab,
    Esc,
    Off,
}

impl SettingQuickRestart {
    pub const ALL: [Self; 3] = [Self::Tab, Self::Esc, Self::Off];
    pub const DEFAULT: Self = Self::Tab;

    pub const fn value(self) -> &'static str {
        match self {
            Self::Tab => "tab",
            Self::Esc => "esc",
            Self::Off => "off",
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum SettingLiveStats {
    On,
    Off,
}

impl SettingLiveStats {
    pub const ALL: [Self; 2] = [Self::On, Self::Off];
    pub const DEFAULT: Self = Self::On;

    pub const fn value(self) -> &'static str {
        match self {
            Self::On => "on",
            Self::Off => "off",
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum SettingFocusMode {
    Auto,
    Always,
    Off,
}

impl SettingFocusMode {
    pub const ALL: [Self; 3] = [Self::Auto, Self::Always, Self::Off];
    pub const DEFAULT: Self = Self::Auto;

    pub const fn value(self) -> &'static str {
        match self {
            Self::Auto => "auto",
            Self::Always => "always",
            Self::Off => "off",
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum SettingFontSize {
    Small,
    Medium,
    Large,
}

impl SettingFontSize {
    pub const ALL: [Self; 3] = [Self::Small, Self::Medium, Self::Large];
    pub const DEFAULT: Self = Self::Medium;

    pub const fn value(self) -> &'static str {
        match self {
            Self::Small => "small",
            Self::Medium => "medium",
            Self::Large => "large",
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum SettingCaret {
    Line,
    Block,
    Underline,
}

impl SettingCaret {
    pub const ALL: [Self; 3] = [Self::Line, Self::Block, Self::Underline];
    pub const DEFAULT: Self = Self::Line;

    pub const fn value(self) -> &'static str {
        match self {
            Self::Line => "line",
            Self::Block => "block",
            Self::Underline => "underline",
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
pub enum SettingDailyGoal {
    #[serde(rename = "off")]
    Off,
    #[serde(rename = "5m")]
    FiveMinutes,
    #[serde(rename = "10m")]
    TenMinutes,
    #[serde(rename = "20m")]
    TwentyMinutes,
    #[serde(rename = "30m")]
    ThirtyMinutes,
}

impl SettingDailyGoal {
    pub const ALL: [Self; 5] = [
        Self::Off,
        Self::FiveMinutes,
        Self::TenMinutes,
        Self::TwentyMinutes,
        Self::ThirtyMinutes,
    ];
    pub const DEFAULT: Self = Self::TenMinutes;

    pub const fn value(self) -> &'static str {
        match self {
            Self::Off => "off",
            Self::FiveMinutes => "5m",
            Self::TenMinutes => "10m",
            Self::TwentyMinutes => "20m",
            Self::ThirtyMinutes => "30m",
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
pub enum SettingTargetSpeed {
    #[serde(rename = "60")]
    Sixty,
    #[serde(rename = "80")]
    Eighty,
    #[serde(rename = "100")]
    OneHundred,
    #[serde(rename = "120")]
    OneHundredTwenty,
}

impl SettingTargetSpeed {
    pub const ALL: [Self; 4] = [
        Self::Sixty,
        Self::Eighty,
        Self::OneHundred,
        Self::OneHundredTwenty,
    ];
    pub const DEFAULT: Self = Self::Eighty;

    pub const fn value(self) -> &'static str {
        match self {
            Self::Sixty => "60",
            Self::Eighty => "80",
            Self::OneHundred => "100",
            Self::OneHundredTwenty => "120",
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
pub enum SettingReminder {
    #[serde(rename = "off")]
    Off,
    #[serde(rename = "18:00")]
    SixPm,
    #[serde(rename = "21:00")]
    NinePm,
}

impl SettingReminder {
    pub const ALL: [Self; 3] = [Self::Off, Self::SixPm, Self::NinePm];
    pub const DEFAULT: Self = Self::NinePm;

    pub const fn value(self) -> &'static str {
        match self {
            Self::Off => "off",
            Self::SixPm => "18:00",
            Self::NinePm => "21:00",
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum SettingKeySound {
    Off,
    Soft,
    Click,
    Typewriter,
}

impl SettingKeySound {
    pub const ALL: [Self; 4] = [Self::Off, Self::Soft, Self::Click, Self::Typewriter];
    pub const DEFAULT: Self = Self::Soft;

    pub const fn value(self) -> &'static str {
        match self {
            Self::Off => "off",
            Self::Soft => "soft",
            Self::Click => "click",
            Self::Typewriter => "typewriter",
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum SettingErrorSound {
    Off,
    On,
}

impl SettingErrorSound {
    pub const ALL: [Self; 2] = [Self::Off, Self::On];
    pub const DEFAULT: Self = Self::Off;

    pub const fn value(self) -> &'static str {
        match self {
            Self::Off => "off",
            Self::On => "on",
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
pub enum SettingVolume {
    #[serde(rename = "25%")]
    Quarter,
    #[serde(rename = "50%")]
    Half,
    #[serde(rename = "75%")]
    ThreeQuarters,
    #[serde(rename = "100%")]
    Full,
}

impl SettingVolume {
    pub const ALL: [Self; 4] = [Self::Quarter, Self::Half, Self::ThreeQuarters, Self::Full];
    pub const DEFAULT: Self = Self::Half;

    pub const fn value(self) -> &'static str {
        match self {
            Self::Quarter => "25%",
            Self::Half => "50%",
            Self::ThreeQuarters => "75%",
            Self::Full => "100%",
        }
    }
}
