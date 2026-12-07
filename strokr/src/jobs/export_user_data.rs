use std::path::Path;

use laravel::{
    Result, notification, now,
    queue::{Queueable, job},
    storage,
    time::{Timestamp, ToSpan},
};
use serde::Serialize;

use crate::{models::User, notifications::UserDataExport};

#[derive(Serialize)]
struct Export<'a> {
    exported_at: Timestamp,
    user: &'a User,
}

impl<'a> Export<'a> {
    fn new(user: &'a User) -> Self {
        Self {
            exported_at: now().into(),
            user,
        }
    }

    fn to_string(&self) -> Result<String> {
        Ok(serde_json::to_string_pretty(self)?)
    }
}

#[derive(Queueable)]
pub struct ExportUserData {
    pub user: User,
}

#[job]
impl ExportUserData {
    async fn handle(self) -> Result<()> {
        let path = Path::new("exports").join(format!("{}.json", self.user.id));
        let path = path.to_str().unwrap();

        storage::put(path, Export::new(&self.user).to_string()?).await?;

        let url = storage::temporary_url(path, 24.hours()).await?;

        notification::to(&self.user)
            .send(UserDataExport { url })
            .await?;

        Ok(())
    }
}
