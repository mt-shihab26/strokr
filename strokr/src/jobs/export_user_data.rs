use std::path::Path;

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
        let file_base = "exports";
        let file_name = format!("{}.json", self.user.id);
        let file_path = Path::new(file_base).join(file_name).display();

        println!("{}", file_path);

        notification::to(&self.user).send(UserDataExport).await?;

        Ok(())
    }
}
