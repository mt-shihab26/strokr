use std::{
    io::{Cursor, Write},
    path::Path,
};
use zip::{ZipWriter, write::SimpleFileOptions};

use laravel::{
    Result, notification,
    queue::{Queueable, job},
    storage,
    time::ToSpan,
};

use crate::{models::User, notifications::UserDataExport};

struct Export<'a> {
    user: &'a User,
}

impl<'a> Export<'a> {
    fn new(user: &'a User) -> Self {
        Self { user }
    }

    fn to_zip(&self) -> Result<Vec<u8>> {
        let mut zip = ZipWriter::new(Cursor::new(Vec::new()));

        zip.start_file("user.json", SimpleFileOptions::default())?;
        zip.write_all(&serde_json::to_vec_pretty(self.user)?)?;

        Ok(zip.finish()?.into_inner())
    }
}

#[derive(Queueable)]
pub struct ExportUserData {
    pub user: User,
}

#[job]
impl ExportUserData {
    async fn handle(self) -> Result<()> {
        let path = Path::new("exports").join(format!("{}.zip", self.user.id));
        let path = path.to_str().unwrap();

        storage::put(path, Export::new(&self.user).to_zip()?).await?;

        let url = storage::temporary_url(path, 24.hours()).await?;

        notification::to(&self.user)
            .send(UserDataExport { url })
            .await?;

        Ok(())
    }
}
