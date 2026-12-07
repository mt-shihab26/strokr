use laravel::{
    mail::Attachment,
    queue::{Queueable, job},
};

use crate::{mail::UserDataExport, models::User};

#[derive(Queueable)]
pub struct ExportUserData {
    pub user: User,
}

#[job]
impl ExportUserData {
    async fn handle(self) -> laravel::Result<()> {
        let json = serde_json::to_vec_pretty(&self.user)?;
        let data = Attachment::from_bytes(json, format!("{}-data.json", self.user.username))
            .content_type("application/json");

        laravel::mail::to(&self.user)
            .send(UserDataExport {
                username: self.user.username.clone(),
                data,
            })
            .await?;

        Ok(())
    }
}
