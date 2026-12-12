use laravel::{
    Result, db,
    inertia::{Page, props, render},
    input,
    model::{create, update},
    prelude::{Authenticated, Redirect, Valid},
};

use crate::{
    enums::{
        SettingCaret, SettingDailyGoal, SettingDuration, SettingErrorSound, SettingFocusMode,
        SettingFontSize, SettingKeySound, SettingLanguage, SettingLayout, SettingLiveStats,
        SettingMode, SettingQuickRestart, SettingReminder, SettingStopOnError, SettingTargetSpeed,
        SettingVolume, SettingWordCount,
    },
    models::{Setting, User},
};

pub async fn edit() -> Page {
    let options = Setting::options();

    render("account/settings/edit", props! { options })
}

#[input(fills = Setting)]
#[validate(authenticated)]
pub struct Update {
    mode: SettingMode,
    duration: SettingDuration,
    words: SettingWordCount,
    language: SettingLanguage,
    layout: SettingLayout,
    stop_on_error: SettingStopOnError,
    quick_restart: SettingQuickRestart,
    live_stats: SettingLiveStats,
    focus_mode: SettingFocusMode,
    font_size: SettingFontSize,
    caret: SettingCaret,
    daily_goal: SettingDailyGoal,
    target_speed: SettingTargetSpeed,
    reminder: SettingReminder,
    key_sound: SettingKeySound,
    error_sound: SettingErrorSound,
    volume: SettingVolume,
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

pub async fn destroy(Authenticated(user): Authenticated<User>) -> Result<Redirect> {
    db::transaction(async |_| {
        user.setting().delete().await?;
        user.setting().create().await?;
        Ok(())
    })
    .await?;

    Ok(Redirect::back().with("success", "Settings reset."))
}
