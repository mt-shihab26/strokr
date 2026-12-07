use laravel::{
    Result,
    prelude::{Authenticated, Redirect},
};

use crate::{jobs::ExportUserData, models::User};

pub async fn store(Authenticated(user): Authenticated<User>) -> Result<Redirect> {
    let message = format!(
        "We're preparing your data. It'll arrive at {} shortly.",
        user.email
    );

    ExportUserData { user }.dispatch().await?;

    Ok(Redirect::back().with("success", message))
}
