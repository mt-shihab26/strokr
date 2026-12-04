use laravel::{
    Result, VERSION, auth,
    inertia::{Page, props, render},
    prelude::{Redirect, redirect},
};

#[auth::page(login)]
pub async fn show() -> Page {
    render("auth/login", props! { version => VERSION })
}

pub async fn store() -> Result<Redirect> {
    Ok(redirect!(show))
}
