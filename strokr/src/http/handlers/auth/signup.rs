use laravel::{
    Result, VERSION,
    auth::Auth,
    hash::Password,
    inertia::{Page, props, render},
    input,
    model::create,
    prelude::{Redirect, Valid},
};

use crate::{http::handlers::welcome, models::User};

pub async fn create() -> Page {
    render("auth/signup", props! { version => VERSION })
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
    #[validate(required, confirmed)]
    password: Password,
    #[fill(skip)]
    password_confirmation: String,
    show_on_leaderboard: bool,
}

pub async fn store(auth: Auth<User>, Valid(form): Valid<Form>) -> Result<Redirect> {
    let user = create!(User { ..form }).await?;

    auth.login(&user).await?;

    Ok(Redirect::intended(welcome::show, ()))
}
