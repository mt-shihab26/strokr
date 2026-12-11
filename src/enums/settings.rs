use laravel::prelude::Enum;
use serde::{Deserialize, Serialize};

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum SettingMode {
    Time,
    Words,
}

impl SettingMode {
    pub const fn as_str(self) -> &'static str {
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

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum SettingLanguage {
    English,
    #[serde(rename = "english 1k")]
    EnglishOneThousand,
    Code,
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum SettingLayout {
    Qwerty,
    Dvorak,
    Colemak,
}
