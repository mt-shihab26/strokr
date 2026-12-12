use laravel::{
    model::{BelongsTo, Faker, IntoCreate, create, factory, model},
    str::Uuid,
    time::Timestamp,
};
use serde_json::{Value, json};

use crate::{
    enums::{SettingDuration, SettingLanguage, SettingLayout, SettingMode, SettingWordCount},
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
