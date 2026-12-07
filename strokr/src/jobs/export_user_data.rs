use laravel::{
    Result, notification,
    queue::{Queueable, job},
};

use crate::{models::User, notifications::UserDataExport};

#[derive(Queueable)]
pub struct ExportUserData {
    pub user: User,
}

#[job]
impl ExportUserData {
    async fn handle(self) -> Result<()> {
        notification::to(&self.user).send(UserDataExport).await?;

        Ok(())
    }
}
