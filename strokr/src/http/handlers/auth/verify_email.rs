use laravel::{
    Result,
    auth::{self, EmailVerification, MustVerifyEmail},
    http::IntoResponse,
    inertia::{props, render},
    prelude::{Authenticated, Redirect, Response},
};

use crate::{http::handlers::welcome, models::User};

#[auth::page(verification_notice)]
pub async fn notice(user: Authenticated<User>) -> Response {
    if user.has_verified_email() {
        return Redirect::intended(welcome::show, ()).into_response();
    }
    render("auth/verify-email", props! { "email" => &user.email }).into_response()
}

pub async fn resend(
    user: Authenticated<User>,
    verification: EmailVerification<User>,
) -> Result<Redirect> {
    if user.has_verified_email() {
        return Ok(Redirect::intended(welcome::show, ()));
    }

    verification.send_link(&user).await?;

    Ok(Redirect::back().with("success", "We've sent you a new verification link."))
}

#[auth::page(verify_email)]
pub async fn verify(verification: EmailVerification<User>) -> Result<Redirect> {
    verification.verify().await?;

    Ok(Redirect::intended(welcome::show, ()).with("success", "Your email is verified."))
}
