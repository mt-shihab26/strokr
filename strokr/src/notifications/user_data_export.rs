use laravel::{
    Result,
    mail::{Attachment, Message},
    notification,
    view::{data, view},
};

use crate::models::User;

pub struct UserDataExport;

#[notification]
impl UserDataExport {
    fn mail(&self, user: &User) -> Result<Message> {
        let json = serde_json::to_vec_pretty(user)?;
        let data = Attachment::from_bytes(json, format!("{}-data.json", user.username))
            .content_type("application/json");

        Ok(Message::new()
            .subject("Your data export")
            .view(view(
                "mail.user-data-export",
                data! { username => user.username },
            ))
            .attach(data))
    }
}
