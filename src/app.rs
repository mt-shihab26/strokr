use laravel::{
    Application, config::mail::MailerConfig, foundation::ApplicationBuilder, inertia, model,
};

use crate::{
    http::middleware::{HandleInertiaRequests, example_middleware},
    mail::{Smtp, SmtpTransport},
    models::User,
    routes,
};

laravel::db::migrations!(fn migrations = "database/migrations");

pub fn configure() -> ApplicationBuilder {
    Application::configure()
        .with_config(|config, _| {
            config.mail.add_mailer("smtp", MailerConfig::custom("smtp"));
        })
        .with_services(|app| {
            app.mail().extend("smtp", async |app, _| {
                SmtpTransport::new(app.config().section::<Smtp>())
            });
        })
        .with_migrations(migrations())
        .with_schema(laravel::db::schema!("database/schema"))
        .with_auth(|auth, _| {
            auth.session::<model::Users<User>>();
        })
        .with_routing(|routing, _| {
            routing
                .web(routes::web::routes)
                .api(routes::api::routes)
                .channels(routes::channels::routes)
                .health("/up");
        })
        .with_middleware(|middleware, _| {
            middleware.web(|web| {
                web.append(inertia::middleware(HandleInertiaRequests))
                    .append(example_middleware);
            });
        })
}

pub fn create() -> Application {
    configure().create()
}
