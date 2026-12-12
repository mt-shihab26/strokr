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

    let page = match setting {
        Some(setting) => render(
            "account/settings/edit",
            props! {
                mode => setting.mode,
                duration => setting.duration,
                words => setting.words,
                language => setting.language,
                layout => setting.layout,
            },
        ),
        None => render(
            "account/settings/edit",
            props! {
                mode => SettingMode::DEFAULT,
                duration => SettingDuration::DEFAULT,
                words => SettingWordCount::DEFAULT,
                language => SettingLanguage::DEFAULT,
                layout => SettingLayout::DEFAULT,
            },
        ),
    };

    Ok(page)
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
