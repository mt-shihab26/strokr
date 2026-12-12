use laravel::{
    Result,
    auth::Auth,
    inertia::{Page, props, render},
    input,
    prelude::{Redirect, Valid},
};

use crate::{
    enums::{SettingDuration, SettingLanguage, SettingLayout, SettingMode, SettingWordCount},
    models::User,
};

pub async fn edit() -> Page {
    render("account/settings/edit", props! {})
}

#[input]
#[validate(authenticated)]
pub struct Update {
    mode: SettingMode,
    duration: SettingDuration,
    words: SettingWordCount,
    language: SettingLanguage,
    layout: SettingLayout,
}

pub async fn update(auth: Auth<User>, Valid(_form): Valid<Update>) -> Result<Redirect> {
    let user = auth.user().await?;

    Ok(Redirect::back().with("success", "Settings updated."))
}
