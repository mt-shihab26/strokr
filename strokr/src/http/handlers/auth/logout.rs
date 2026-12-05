use laravel::{Result, auth::Auth, inertia::Inertia, prelude::Redirect};

use crate::models::User;

pub async fn action(auth: Auth<User>, inertia: Inertia) -> Result<Redirect> {
    auth.logout().await?;

    inertia.clear_history();

    Ok(Redirect::to("/"))
}
