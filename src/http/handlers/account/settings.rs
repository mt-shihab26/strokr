use laravel::{
    Result,
    auth::Auth,
    inertia::{Page, props, render},
    input,
    model::{create, update},
    prelude::{Authenticated, Redirect, Valid},
};

use crate::{
    enums::{SettingDuration, SettingLanguage, SettingLayout, SettingMode, SettingWordCount},
    models::{Setting, User},
};

pub async fn edit(auth: Auth<User>) -> Result<Page> {
    let setting = match auth.user().await? {
        Some(user) => user.setting().first().await?,
        None => None,
    };

    let setting = match setting {
        Some(setting) => setting,
        None => Setting::defaults(),
    };

    Ok(render(
        "account/settings/edit",
        props! {
            setting,
            "options.modes" => SettingMode::ALL,
            "options.durations" => SettingDuration::ALL,
            "options.word_counts" => SettingWordCount::ALL,
            "options.languages" => SettingLanguage::ALL,
            "options.layouts" => SettingLayout::ALL,
        },
    ))
}

#[input(fills = Setting)]
#[validate(authenticated)]
pub struct Update {
    mode: SettingMode,
    duration: SettingDuration,
    words: SettingWordCount,
    language: SettingLanguage,
    layout: SettingLayout,
}

pub async fn update(
    Authenticated(user): Authenticated<User>,
    Valid(form): Valid<Update>,
) -> Result<Redirect> {
    match user.setting().first().await? {
        Some(mut setting) => {
            update!(setting { ..form }).await?;
        }
        None => {
            create!(user.setting() { ..form }).await?;
        }
    }
    Ok(Redirect::back().with("success", "Settings updated."))
}
