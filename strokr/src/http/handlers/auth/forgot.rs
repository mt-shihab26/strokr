use laravel::{
    Result,
    auth::Passwords,
    inertia::{Page, props, render},
    input,
    prelude::{Redirect, Valid},
};

use crate::models::User;

pub async fn create() -> Page {
    render("auth/forgot-password", props! {})
}

#[input]
#[validate(anyone)]
pub struct Form {
    #[transform(lowercase)]
    #[validate(required, email)]
    email: String,
}

pub async fn store(passwords: Passwords<User>, Valid(form): Valid<Form>) -> Result<Redirect> {
    passwords.send_reset_link(&form.email).await?;

    Ok(Redirect::back().with(
        "success",
        "If that email has an account, we've sent it a reset link.",
    ))
}
