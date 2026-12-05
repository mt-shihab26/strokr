use laravel::{db::seeder, model::create};

use crate::models::User;

#[seeder(default, without_events)]
pub async fn database() -> laravel::Result<()> {
    // User::factory().count(10).create().await?;

    create!(User::factory() {
        username: "Test User",
        email: "test@example.com",
    })
    .await?;

    Ok(())
}
