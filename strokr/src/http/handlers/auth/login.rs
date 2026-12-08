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
    // Caps guesses against one account when they're spread across many IPs.
    let account_limit = Limit::per_hour(20);
    let account_key = format!("login:{}", form.email);

    rate_limit::check(&key, limit).await??;
    rate_limit::check(&account_key, account_limit).await??;

    if let Err(error) = auth
        .attempt(&form.email, &form.password)
        .remember(form.remember)
        .await
    {
        rate_limit::hit(&key, limit).await?;
        rate_limit::hit(&account_key, account_limit).await?;
        return Err(error);
    }

    rate_limit::clear(&key).await?;
    rate_limit::clear(&account_key).await?;

    Ok(Redirect::intended(home::index, ()))
}
