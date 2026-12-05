use laravel::{
    Result,
    auth::Auth,
    inertia::{Page, props, render},
    input,
    prelude::{Redirect, Valid},
};

use crate::models::User;

pub async fn create() -> Page {
    render("auth/reset-password", props! {})
}

#[input]
#[validate(anyone)]
pub struct Form {
    #[transform(lowercase)]
    #[validate(required, email)]
    email: String,
}

pub async fn store(_auth: Auth<User>, _form: Valid<Form>) -> Result<Redirect> {
    Ok(Redirect::back())
}
