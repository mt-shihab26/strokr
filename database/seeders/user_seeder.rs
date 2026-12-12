use laravel::{db::seeder, model::create};

use crate::models::{Setting, User};

#[seeder(without_events)]
pub async fn user_seeder() -> laravel::Result<()> {
    create!(User::factory().has(User::setting, Setting::factory()) {
        username: "test-user",
        email: "test@example.com",
    })
    .await?;

    Ok(())
}
