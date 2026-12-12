use laravel::{
    Result,
    inertia::{Page, props, render},
    input,
    model::{create, update},
    prelude::{Authenticated, Redirect, Valid},
};

use crate::{
    enums::{SettingDuration, SettingLanguage, SettingLayout, SettingMode, SettingWordCount},
    models::{Setting, User},
};

pub async fn edit() -> Page {
    render("account/settings/edit", props! {})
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
