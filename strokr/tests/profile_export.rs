use app::{jobs::ExportUserData, mail::UserDataExport, models::User};
use laravel::{mail, queue, testing::prelude::*};

#[laravel::test]
async fn requesting_an_export_queues_the_job(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let queue = queue::fake();

    app.post("/profile/export")
        .acting_as(&user)
        .await
        .assert_redirect();

    queue.assert_pushed_where::<ExportUserData>(|job| job.user.id == user.id);

    Ok(())
}

#[laravel::test]
async fn guests_cannot_request_an_export(app: Application) {
    let queue = queue::fake();

    app.post("/profile/export").await.assert_redirect();

    queue.assert_nothing_pushed();
}

#[laravel::test]
async fn the_export_job_emails_the_user_their_data(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let mail = mail::fake();

    app.job(ExportUserData { user: user.clone() })
        .await
        .assert_succeeded();

    mail.assert_sent_where::<UserDataExport>(|sent| {
        sent.has_to(&user.email) && sent.mailable().username == user.username
    });

    Ok(())
}
