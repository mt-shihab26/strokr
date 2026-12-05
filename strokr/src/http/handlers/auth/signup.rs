use laravel::{
    Result, VERSION,
    auth::Auth,
    hash::Password,
    inertia::{Page, props, render},
    input,
    prelude::{Redirect, Valid},
};

use crate::{http::handlers::welcome, models::User};

pub async fn create() -> Page {
    render("auth/signup", props! { version => VERSION })
}

#[input]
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
    profile_public: bool,
}

pub async fn store(auth: Auth<User>, form: Valid<Form>) -> Result<Redirect> {
    dbg!(&form.username);

    auth.attempt(&form.email, &form.password).await?;

    Ok(Redirect::intended(welcome::show, ()))
}
