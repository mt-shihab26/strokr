use laravel::{
    Result,
    auth::Auth,
    db::{self, col},
    inertia::{Page, props, render},
    input,
    prelude::{Authenticated, Redirect, Valid},
    validation::invalid,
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

#[input]
#[validate(anyone)]
pub struct DeleteForm {
    #[validate(required)]
    username: String,
}

pub async fn destroy(
    auth: Auth<User>,
    Authenticated(user): Authenticated<User>,
    form: Valid<DeleteForm>,
) -> Result<Redirect> {
    if form.username != user.username {
        invalid!(username => "That doesn't match your username.");
    }

    auth.logout().await?;
    db::table("sessions")
        .filter(col("user_id").eq(user.id))
        .delete()
        .await?;
    user.delete().await?;

    Ok(Redirect::to("/").with("success", "Your account has been deleted."))
}
