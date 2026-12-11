use laravel::prelude::Enum;
use serde::{Deserialize, Serialize};

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum SettingMode {
    Time,
    Words,
}

impl SettingMode {
    pub const DEFAULT: Self = Self::Time;

    pub const fn value(self) -> &'static str {
        match self {
            Self::Time => "time",
            Self::Words => "words",
        }
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize)]
#[repr(i32)]
pub enum SettingDuration {
    Fifteen = 15,
    Thirty = 30,
    Sixty = 60,
    OneHundredTwenty = 120,
}

impl SettingDuration {
    pub const DEFAULT: Self = Self::Thirty;

    pub const fn value(self) -> i32 {
        self as i32
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize)]
#[repr(i32)]
pub enum SettingWordCount {
    Ten = 10,
    TwentyFive = 25,
    Fifty = 50,
    OneHundred = 100,
}

impl SettingWordCount {
    pub const DEFAULT: Self = Self::Fifty;

    pub const fn value(self) -> i32 {
        self as i32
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
    pub const DEFAULT: Self = Self::Qwerty;

    pub const fn value(self) -> &'static str {
        match self {
            Self::Qwerty => "qwerty",
            Self::Dvorak => "dvorak",
            Self::Colemak => "colemak",
        }
    }
}
