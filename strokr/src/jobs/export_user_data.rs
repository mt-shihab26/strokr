use std::io::{Cursor, Write};
use zip::{ZipWriter, write::SimpleFileOptions};

use laravel::{
    Result, notification,
    queue::{Queueable, job},
    storage,
    str::Uuid,
    time::ToSpan,
    url,
};

use crate::{http::handlers::profile, models::User, notifications::UserDataExport};

struct Export<'a> {
    user: &'a User,
}

impl<'a> Export<'a> {
    fn new(user: &'a User) -> Self {
        Self { user }
    }

    fn to_zip(&self) -> Result<Vec<u8>> {
        let mut zip = ZipWriter::new(Cursor::new(Vec::new()));

        zip.start_file(
            self.user.export_entry("user.json"),
            SimpleFileOptions::default(),
        )?;
        zip.write_all(&serde_json::to_vec_pretty(self.user)?)?;

        Ok(zip.finish()?.into_inner())
    }
}

#[derive(Queueable)]
pub struct ExportUserData {
    pub user_id: Uuid,
}

#[job]
impl ExportUserData {
    async fn handle(self) -> Result<()> {
        let Some(user) = User::find(self.user_id).await? else {
            return Ok(());
        };

        let path = user.export_path();

        storage::put(&path, Export::new(&user).to_zip()?).await?;

        let url = url::temporary_signed_route(profile::export_download, 24.hours(), user.id)?;

        notification::to(&user).send(UserDataExport { url }).await?;

        Ok(())
    }
}
