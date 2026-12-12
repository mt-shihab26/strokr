use laravel::{
    Result,
    auth::{Auth, EmailVerification},
    db,
    hash::Password,
    inertia::{Page, props, render},
    input,
    model::create,
    prelude::{Redirect, Valid},
};

use crate::{
    enums::{
        SettingCaret, SettingDailyGoal, SettingDuration, SettingErrorSound, SettingFocusMode,
        SettingFontSize, SettingKeySound, SettingLanguage, SettingLayout, SettingLiveStats,
        SettingMode, SettingQuickRestart, SettingReminder, SettingStopOnError, SettingTargetSpeed,
        SettingVolume, SettingWordCount,
    },
    http::handlers::home,
    models::{Setting, User},
};

pub async fn create() -> Page {
    render("auth/signup", props! {})
}

#[input(fills = Setting)]
pub struct SettingForm {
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

#[input(fills = User)]
#[validate(anyone)]
pub struct Form {
    #[transform(lowercase)]
    #[validate(
        required,
        min_length(3),
        max_length(32),
        alpha_dash,
        ascii,
        unique(User::username)
    )]
    username: String,
    #[transform(lowercase)]
    #[validate(required, email, max_length(255), unique(User::email))]
    email: String,
    #[validate(required, password, confirmed)]
    password: Password,
    #[fill(skip)]
    password_confirmation: String,
    #[serde(default)]
    show_on_leaderboard: bool,
    #[fill(skip)]
    setting: Option<SettingForm>,
}

pub async fn store(
    auth: Auth<User>,
    verification: EmailVerification<User>,
    Valid(mut form): Valid<Form>,
) -> Result<Redirect> {
    let setting = form.setting.take();

    let user = db::transaction(async |_| {
        let user = create!(User { ..form }).await?;

        match setting {
            Some(setting) => create!(user.setting() { ..setting }).await?,
            None => user.setting().create().await?,
        };

        Ok(user)
    })
    .await?;

    auth.login(&user).await?;

    verification.send_link(&user).await?;

    Ok(Redirect::intended(home::index, ()))
}
