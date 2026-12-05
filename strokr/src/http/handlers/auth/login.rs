use laravel::{
    Result, VERSION,
    auth::{self, Auth},
    hash::Password,
    inertia::{Page, props, render},
    input,
    prelude::{Redirect, Valid},
};

use crate::{http::handlers::welcome, models::User};

#[auth::page(login)]
pub async fn create() -> Page {
    render("auth/login", props! { version => VERSION })
}

#[input]
#[validate(anyone)]
pub struct Form {
    #[transform(lowercase)]
    #[validate(required, email)]
    email: String,
    #[validate(required)]
    password: Password,
    #[serde(default)]
    remember: bool,
}

pub async fn store(auth: Auth<User>, form: Valid<Form>) -> Result<Redirect> {
    auth.attempt(&form.email, &form.password)
        .remember(form.remember)
        .await?;

    Ok(Redirect::intended(welcome::show, ()))
}
