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
        let path = Path::new("exports").join(format!("{}.json", self.user.id));
        let path = path.to_str().unwrap();

        storage::put(path, "abc hello").await?;

        let url = storage::temporary_url(path, 24.hours()).await?;

        notification::to(&self.user)
            .send(UserDataExport { url })
            .await?;

        Ok(())
    }
}
