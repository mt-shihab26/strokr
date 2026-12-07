use laravel::{
    Result,
    inertia::{Page, props, render},
    prelude::{Authenticated, Redirect},
};

use crate::{jobs::ExportUserData, models::User};

pub async fn index(Authenticated(user): Authenticated<User>) -> Page {
    render("profile/index", props! { user => user })
}

pub async fn edit(Authenticated(user): Authenticated<User>) -> Page {
    render("profile/edit", props! { user => user })
}

pub async fn export(Authenticated(user): Authenticated<User>) -> Result<Redirect> {
    let message = format!(
        "We're preparing your data. It'll arrive at {} shortly.",
        user.email
    );

    ExportUserData { user }.dispatch().await?;

    Ok(Redirect::back().with("success", message))
}

pub async fn delete(Authenticated(user): Authenticated<User>) -> Result<Redirect> {
    let message = format!(
        "We're preparing your data. It'll arrive at {} shortly.",
        user.email
    );

    ExportUserData { user }.dispatch().await?;

    Ok(Redirect::back().with("success", message))
}
