use laravel::{
    model::{BelongsTo, Faker, IntoCreate, create, factory, model},
    str::Uuid,
    time::Timestamp,
};

use crate::{
    enums::settings::{
        SettingDuration, SettingLanguage, SettingLayout, SettingMode, SettingWordCount,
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

    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub user: BelongsTo<User>,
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
