use laravel::{
    Result,
    mail::Message,
    notification,
    view::{data, view},
};

use crate::models::User;

pub struct UserDataExport {
    pub url: String,
}

#[notification]
impl UserDataExport {
    fn mail(&self, user: &User) -> Result<Message> {
        let subject = "Your data export";

        let html = view(
            "mails.user-data-export",
            data! {
                username => user.username,
                email => user.email,
                url => self.url
            },
        );

        Ok(Message::new().subject(subject).view(html))
    }
}
