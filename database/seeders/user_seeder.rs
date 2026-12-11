use laravel::{db::seeder, model::create};

use crate::models::User;

#[seeder(default, without_events)]
pub async fn user_seeder() -> laravel::Result<()> {
    create!(User::factory() {
        username: "test-user",
        email: "test@example.com",
    })
    .await?;

    Ok(())
}
