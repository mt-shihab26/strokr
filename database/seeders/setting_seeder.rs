use laravel::{db, db::seeder};

use crate::models::{Setting, User};

#[seeder]
pub async fn setting_seeder() -> laravel::Result<()> {
    if let Some(user) = User::query()
        .doesnt_have(User::setting)
        .order_by(db::random())
        .first()
        .await?
    {
        Setting::factory()
            .for_(Setting::user, &user)
            .create()
            .await?;
    } else {
        Setting::factory().create().await?;
    }

    Ok(())
}
