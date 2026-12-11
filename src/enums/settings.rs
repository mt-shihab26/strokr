use laravel::prelude::Enum;
use serde::{Deserialize, Deserializer, Serialize, Serializer};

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

#[derive(Clone, Copy, Debug, PartialEq)]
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

impl Serialize for SettingDuration {
    fn serialize<S>(&self, serializer: S) -> Result<S::Ok, S::Error>
    where
        S: Serializer,
    {
        serializer.serialize_i32(self.value())
    }
}

impl<'de> Deserialize<'de> for SettingDuration {
    fn deserialize<D>(deserializer: D) -> Result<Self, D::Error>
    where
        D: Deserializer<'de>,
    {
        match i32::deserialize(deserializer)? {
            15 => Ok(Self::Fifteen),
            30 => Ok(Self::Thirty),
            60 => Ok(Self::Sixty),
            120 => Ok(Self::OneHundredTwenty),
            value => Err(serde::de::Error::custom(format!(
                "invalid duration setting: {value}"
            ))),
        }
    }
}

impl From<SettingDuration> for laravel::db::Value<'_> {
    fn from(value: SettingDuration) -> Self {
        value.value().into()
    }
}

impl From<&SettingDuration> for laravel::db::Value<'_> {
    fn from(value: &SettingDuration) -> Self {
        value.value().into()
    }
}

impl laravel::db::Decode for SettingDuration {
    fn decode(row: &laravel::db::Row, index: usize) -> laravel::Result<Self> {
        let value = <i32 as laravel::db::Decode>::decode(row, index)?;
        serde_json::from_value(serde_json::Value::from(value)).map_err(Into::into)
    }
}

#[derive(Clone, Copy, Debug, PartialEq)]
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

impl Serialize for SettingWordCount {
    fn serialize<S>(&self, serializer: S) -> Result<S::Ok, S::Error>
    where
        S: Serializer,
    {
        serializer.serialize_i32(self.value())
    }
}

impl<'de> Deserialize<'de> for SettingWordCount {
    fn deserialize<D>(deserializer: D) -> Result<Self, D::Error>
    where
        D: Deserializer<'de>,
    {
        match i32::deserialize(deserializer)? {
            10 => Ok(Self::Ten),
            25 => Ok(Self::TwentyFive),
            50 => Ok(Self::Fifty),
            100 => Ok(Self::OneHundred),
            value => Err(serde::de::Error::custom(format!(
                "invalid word count setting: {value}"
            ))),
        }
    }
}

impl From<SettingWordCount> for laravel::db::Value<'_> {
    fn from(value: SettingWordCount) -> Self {
        value.value().into()
    }
}

impl From<&SettingWordCount> for laravel::db::Value<'_> {
    fn from(value: &SettingWordCount) -> Self {
        value.value().into()
    }
}

impl laravel::db::Decode for SettingWordCount {
    fn decode(row: &laravel::db::Row, index: usize) -> laravel::Result<Self> {
        let value = <i32 as laravel::db::Decode>::decode(row, index)?;
        serde_json::from_value(serde_json::Value::from(value)).map_err(Into::into)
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
