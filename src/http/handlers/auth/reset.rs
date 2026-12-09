use laravel::{
    Result,
    auth::{self, Passwords},
    hash::Password,
    inertia::{Page, props, render},
    prelude::{Redirect, Valid, *},
};

use crate::{http::handlers::auth::login, models::User};

#[laravel::query]
pub struct ResetLink {
    #[default]
    email: String,
}

#[auth::page(reset_password)]
pub async fn create(
    Params(token): Params<String>,
    Query(ResetLink { email }): Query<ResetLink>,
) -> Page {
    render(
        "auth/reset-password",
        props! {"token" => token, "email" => email},
    )
}

#[laravel::input]
#[validate(anyone)]
pub struct ResetPassword {
    #[validate(required)]
    token: String,
    #[transform(lowercase)]
    #[validate(required, email)]
    email: String,
    #[validate(required, password, confirmed)]
    password: Password,
}

pub async fn store(
    passwords: Passwords<User>,
    Valid(form): Valid<ResetPassword>,
) -> Result<Redirect> {
    passwords
        .reset(&form.email, &form.token, &form.password)
        .await?;

    Ok(Redirect::route(login::create, ()).with("success", "Your password has been reset."))
}
