use laravel::{
    Result,
    auth::{Auth, EmailVerification},
    hash::Password,
    inertia::{Page, props, render},
    input,
    model::create,
    prelude::{Redirect, Valid},
};

use crate::{http::handlers::welcome, models::User};

pub async fn create() -> Page {
    render("auth/signup", props! {})
}

#[input(fills = User)]
#[validate(anyone)]
pub struct Form {
    #[transform(lowercase)]
    #[validate(required, unique(User::username))]
    username: String,
    #[transform(lowercase)]
    #[validate(required, email, unique(User::email))]
    email: String,
    #[validate(required, password, confirmed)]
    password: Password,
    #[fill(skip)]
    password_confirmation: String,
    show_on_leaderboard: bool,
}

pub async fn store(
    auth: Auth<User>,
    verification: EmailVerification<User>,
    Valid(form): Valid<Form>,
) -> Result<Redirect> {
    let user = create!(User { ..form }).await?;

    auth.login(&user).await?;

    verification.send_link(&user).await?;

    Ok(Redirect::intended(welcome::show, ()))
}
