use laravel::{
    Result,
    auth::Auth,
    inertia::{Page, props, render},
};

use crate::models::User;

pub mod export;

pub async fn index(auth: Auth<User>) -> Result<Page> {
    let user = auth.user().await?;

    Ok(render("profile/index", props! { user => user }))
}

pub async fn edit(auth: Auth<User>) -> Result<Page> {
    let user = auth.user().await?;

    Ok(render("profile/edit", props! { user => user }))
}
