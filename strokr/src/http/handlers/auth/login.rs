use laravel::{
    Result,
    auth::{self, Auth},
    hash::Password,
    inertia::{Page, props, render},
    input,
    prelude::Redirect,
    rate_limit::{self, Limit},
    validation::ValidRequest,
};

use crate::{http::handlers::home, models::User};

#[auth::page(login)]
pub async fn create() -> Page {
    render("auth/login", props! {})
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

pub async fn store(auth: Auth<User>, form: ValidRequest<Form>) -> Result<Redirect> {
    let limit = Limit::per_minute(5);
    let key = format!("login:{}|{}", form.email, form.request().ip());

    rate_limit::check(&key, limit).await??;

    if let Err(error) = auth
        .attempt(&form.email, &form.password)
        .remember(form.remember)
        .await
    {
        rate_limit::hit(&key, limit).await?;
        return Err(error);
    }

    rate_limit::clear(&key).await?;

    Ok(Redirect::intended(home::index, ()))
}
