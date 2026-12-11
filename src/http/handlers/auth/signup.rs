use laravel::{
    Result,
    auth::{Auth, EmailVerification},
    hash::Password,
    inertia::{Page, props, render},
    input,
    model::create,
    prelude::{Redirect, Valid},
};

use crate::{http::handlers::home, models::User};

pub async fn create() -> Page {
    render("auth/signup", props! {})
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
}

pub async fn store(
    auth: Auth<User>,
    verification: EmailVerification<User>,
    Valid(form): Valid<Form>,
) -> Result<Redirect> {
    let user = create!(User { ..form }).await?;
    user.setting().create().await?;

    auth.login(&user).await?;

    verification.send_link(&user).await?;

    Ok(Redirect::intended(home::index, ()))
}
