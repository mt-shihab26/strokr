use std::{
    io::{Cursor, Write},
    time::Duration,
};
use zip::{ZipWriter, write::SimpleFileOptions};

use laravel::{
    Result, notification,
    queue::{Queueable, job},
    storage,
    str::Uuid,
    stream::TryStreamExt,
    url,
};

use crate::{http::handlers::account, models::User, notifications::UserDataExport};

const EXPORT_LIFETIME: Duration = Duration::from_secs(24 * 60 * 60);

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

        let url = url::temporary_signed_route(
            account::profile::export_download,
            EXPORT_LIFETIME,
            user.id,
        )?;

        notification::to(&user)
            .queue(UserDataExport { url })
            .await?;

        Ok(())
    }
}

// Also catches zips written by a job that was still running when its user deleted their account.
pub async fn prune_expired_exports() -> Result<()> {
    let paths: Vec<String> = storage::files(User::EXPORT_DIRECTORY)?
        .try_collect()
        .await?;

    for path in paths {
        let expired = storage::last_modified(&path)
            .await?
            .is_some_and(|modified| modified.elapsed().is_ok_and(|age| age > EXPORT_LIFETIME));

        if expired {
            storage::delete(&path).await?;
        }
    }

    Ok(())
}
