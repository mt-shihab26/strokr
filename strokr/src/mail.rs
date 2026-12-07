use laravel::mail::{Attachment, Mailable};

#[derive(Mailable)]
#[mail(subject = "Your data export")]
pub struct UserDataExport {
    pub username: String,
    #[mail(attach)]
    pub data: Attachment,
}
