use laravel::{
    Result,
    config::Section,
    mail::{Address, Email, SentMessage, Transport},
};
use lettre::{
    AsyncSmtpTransport, AsyncTransport, Message, Tokio1Executor,
    message::{
        Attachment, Mailbox, MultiPart, SinglePart,
        header::{ContentType, HeaderName, HeaderValue},
    },
    transport::smtp::{
        authentication::Credentials,
        client::{Tls, TlsParameters},
    },
};

#[derive(Clone, Section)]
pub struct Smtp {
    #[env("MAIL_SCHEME", default = "smtp")]
    pub scheme: String,

    #[env("MAIL_HOST", default = "127.0.0.1")]
    pub host: String,

    #[env("MAIL_PORT", default = 2525)]
    pub port: u16,

    #[env("MAIL_USERNAME")]
    pub username: Option<String>,

    #[env("MAIL_PASSWORD")]
    pub password: Option<String>,
}

pub struct SmtpTransport {
    mailer: AsyncSmtpTransport<Tokio1Executor>,
}

impl SmtpTransport {
    pub fn new(config: &Smtp) -> Result<Self> {
        // Remote servers must use STARTTLS so a MITM can't strip it and read the credentials; local mail catchers often lack TLS.
        let local = matches!(config.host.as_str(), "127.0.0.1" | "localhost" | "::1");
        let mut builder = if config.scheme == "smtps" || config.port == 465 {
            AsyncSmtpTransport::<Tokio1Executor>::relay(&config.host)?
        } else if local {
            AsyncSmtpTransport::<Tokio1Executor>::builder_dangerous(&config.host)
                .tls(Tls::Opportunistic(TlsParameters::new(config.host.clone())?))
        } else {
            AsyncSmtpTransport::<Tokio1Executor>::starttls_relay(&config.host)?
        };

        if let (Some(username), Some(password)) = (&config.username, &config.password) {
            builder = builder.credentials(Credentials::new(username.clone(), password.clone()));
        }

        Ok(Self {
            mailer: builder.port(config.port).build(),
        })
    }
}

impl Transport for SmtpTransport {
    async fn send(&self, email: &Email) -> Result<SentMessage> {
        let mut message = Message::builder()
            .from(mailbox(email.from())?)
            .subject(email.subject());

        for address in email.reply_to() {
            message = message.reply_to(mailbox(address)?);
        }
        for address in email.to() {
            message = message.to(mailbox(address)?);
        }
        for address in email.cc() {
            message = message.cc(mailbox(address)?);
        }
        for address in email.bcc() {
            message = message.bcc(mailbox(address)?);
        }

        let mut body = MultiPart::alternative().singlepart(SinglePart::plain(
            email.text().unwrap_or_default().to_owned(),
        ));
        if let Some(html) = email.html() {
            body = body.singlepart(SinglePart::html(html.to_owned()));
        }

        let mut parts = MultiPart::mixed().multipart(body);
        for attachment in email.attachments() {
            let file = match attachment.content_id() {
                Some(id) => Attachment::new_inline(id.to_owned()),
                None => Attachment::new(attachment.file_name().to_owned()),
            };
            let content_type = ContentType::parse(attachment.mime_type())?;

            parts = parts.singlepart(file.body(attachment.bytes().await?.to_vec(), content_type));
        }

        let mut message = message.multipart(parts)?;
        for (name, value) in email.headers() {
            let name = HeaderName::new_from_ascii(name.clone())?;
            message
                .headers_mut()
                .insert_raw(HeaderValue::new(name, value.clone()));
        }

        self.mailer.send(message).await?;

        Ok(SentMessage::new(email.id()))
    }
}

fn mailbox(address: &Address) -> Result<Mailbox> {
    Ok(Mailbox::new(
        address.name().map(str::to_owned),
        address.email().parse()?,
    ))
}
