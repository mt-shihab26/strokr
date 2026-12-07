use app::{jobs::ExportUserData, models::User};
use laravel::testing::prelude::*;

#[laravel::test]
async fn exporting_user_data_succeeds(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.job(ExportUserData { user_id: user.id })
        .await
        .assert_succeeded();

    Ok(())
}
