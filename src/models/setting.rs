use laravel::{
    model::{BelongsTo, Faker, IntoCreate, create, factory, model},
    str::Uuid,
    time::Timestamp,
};
use serde_json::{Value, json};

use crate::{
    enums::{
        SettingCaret, SettingDailyGoal, SettingDuration, SettingErrorSound, SettingFocusMode,
        SettingFontSize, SettingKeySound, SettingLanguage, SettingLayout, SettingLiveStats,
        SettingMode, SettingQuickRestart, SettingReminder, SettingStopOnError, SettingTargetSpeed,
        SettingVolume, SettingWordCount,
    },
    models::User,
};

#[model]
pub struct Setting {
    pub id: Uuid,
    pub user_id: Uuid,

    #[default]
    pub mode: SettingMode,
    #[default]
    pub duration: SettingDuration,
    #[default]
    pub words: SettingWordCount,
    #[default]
    pub language: SettingLanguage,
    #[default]
    pub layout: SettingLayout,
    #[default]
    pub stop_on_error: SettingStopOnError,
    #[default]
    pub quick_restart: SettingQuickRestart,
    #[default]
    pub live_stats: SettingLiveStats,
    #[default]
    pub focus_mode: SettingFocusMode,
    #[default]
    pub font_size: SettingFontSize,
    #[default]
    pub caret: SettingCaret,
    #[default]
    pub daily_goal: SettingDailyGoal,
    #[default]
    pub target_speed: SettingTargetSpeed,
    #[default]
    pub reminder: SettingReminder,
    #[default]
    pub key_sound: SettingKeySound,
    #[default]
    pub error_sound: SettingErrorSound,
    #[default]
    pub volume: SettingVolume,

    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub user: BelongsTo<User>,
}

impl Setting {
    pub fn options() -> Value {
        json!({
            "modes": SettingMode::ALL,
            "durations": SettingDuration::ALL,
            "word_counts": SettingWordCount::ALL,
            "languages": SettingLanguage::ALL,
            "layouts": SettingLayout::ALL,
            "stop_on_errors": SettingStopOnError::ALL,
            "quick_restarts": SettingQuickRestart::ALL,
            "live_stats": SettingLiveStats::ALL,
            "focus_modes": SettingFocusMode::ALL,
            "font_sizes": SettingFontSize::ALL,
            "carets": SettingCaret::ALL,
            "daily_goals": SettingDailyGoal::ALL,
            "target_speeds": SettingTargetSpeed::ALL,
            "reminders": SettingReminder::ALL,
            "key_sounds": SettingKeySound::ALL,
            "error_sounds": SettingErrorSound::ALL,
            "volumes": SettingVolume::ALL,
        })
    }

    pub fn defaults() -> Self {
        let now = laravel::now().timestamp();

        Self {
            id: Uuid::nil(),
            user_id: Uuid::nil(),
            mode: SettingMode::DEFAULT,
            duration: SettingDuration::DEFAULT,
            words: SettingWordCount::DEFAULT,
            language: SettingLanguage::DEFAULT,
            layout: SettingLayout::DEFAULT,
            stop_on_error: SettingStopOnError::DEFAULT,
            quick_restart: SettingQuickRestart::DEFAULT,
            live_stats: SettingLiveStats::DEFAULT,
            focus_mode: SettingFocusMode::DEFAULT,
            font_size: SettingFontSize::DEFAULT,
            caret: SettingCaret::DEFAULT,
            daily_goal: SettingDailyGoal::DEFAULT,
            target_speed: SettingTargetSpeed::DEFAULT,
            reminder: SettingReminder::DEFAULT,
            key_sound: SettingKeySound::DEFAULT,
            error_sound: SettingErrorSound::DEFAULT,
            volume: SettingVolume::DEFAULT,
            created_at: now,
            updated_at: now,
            user: BelongsTo::default(),
            __connection: Default::default(),
        }
    }
}

#[factory(Setting)]
pub struct SettingFactory;

impl SettingFactory {
    fn definition(_: &mut Faker) -> impl IntoCreate<Setting> {
        create!(Setting {
            user: User::factory(),
        })
    }
}
