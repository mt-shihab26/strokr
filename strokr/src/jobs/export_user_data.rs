use std::path::Path;

use laravel::{
    Result, notification,
    queue::{Queueable, job},
    storage,
    time::ToSpan,
};

use crate::{models::User, notifications::UserDataExport};

#[derive(Queueable)]
pub struct ExportUserData {
    pub user: User,
}

#[job]
impl ExportUserData {
    async fn handle(self) -> Result<()> {
        let file_base = "exports";
        let file_name = format!("{}.json", self.user.id);
        let file_path = Path::new(file_base).join(file_name);

        storage::put(file_path.to_str().unwrap(), "abc hello").await?;

        let url = storage::temporary_url(file_path.to_str().unwrap(), 24.hours()).await?;

        notification::to(&self.user)
            .send(UserDataExport { url })
            .await?;

        Ok(())
    }
}
