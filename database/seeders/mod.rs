use laravel::db::seeder;

mod setting_seeder;
mod user_seeder;

pub use setting_seeder::setting_seeder;
pub use user_seeder::user_seeder;

#[seeder(default, without_events)]
pub async fn database() -> laravel::Result<()> {
    user_seeder().await?;
    setting_seeder().await?;

    Ok(())
}
