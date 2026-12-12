use laravel::{
    abort,
    auth::{Authenticate, RedirectIfAuthenticated, RequireVerifiedEmail},
    http::middleware::{Throttle, ValidateSignature},
    prelude::Router,
};

use crate::http::handlers::{account, auth, home, info};

pub fn routes(route: &mut Router) {
    route.get("/", home::index);

    route.middleware(RedirectIfAuthenticated).group(|route| {
        route.prefix("/login").group(|route| {
            route.get("/", auth::login::create);
            route
                .post("/", auth::login::store)
                .middleware(Throttle::per_minute(10).bucket("login"));
        });

        route.prefix("/signup").group(|route| {
            route.get("/", auth::signup::create);
            route
                .post("/", auth::signup::store)
                .middleware(Throttle::per_hour(5).bucket("signup"));
        });

        route.prefix("/forgot-password").group(|route| {
            route.get("/", auth::forgot::create);
            route
                .post("/", auth::forgot::store)
                .middleware(Throttle::per_minute(3).bucket("forgot-password"));
        });

        route.prefix("/reset-password").group(|route| {
            route.get("/{token}", auth::reset::create);
            route
                .post("/", auth::reset::store)
                .middleware(Throttle::per_minute(5).bucket("reset-password"));
        });
    });

    route.middleware(Authenticate).group(|route| {
        route.get("/verify-email", auth::verify_email::notice);
        route
            .post("/verify-email", auth::verify_email::resend)
            .middleware(Throttle::per_minute(6).bucket("verification-resend"));
        route
            .get("/verify-email/{id}/{hash}", auth::verify_email::verify)
            .middleware(Throttle::per_minute(6).bucket("verification-verify"));

        route.post("/logout", auth::logout::action);

        route.prefix("/profile").group(|route| {
            route.get("/", account::profile::index);
            route.get("/edit", account::profile::edit);
            route
                .patch("/email", account::profile::email_update)
                .middleware(Throttle::per_minute(3).bucket("profile-email"));

            route.middleware(RequireVerifiedEmail).group(|route| {
                route.patch("/avatar", account::profile::avatar_update);
                route.delete("/avatar", account::profile::avatar_destroy);
                route.patch("/", account::profile::update);
                route.patch("/password", account::profile::password_update);
                route.patch("/privacy", account::profile::privacy_update);
                route
                    .post("/export", account::profile::export)
                    .middleware(Throttle::per_hour(3).bucket("profile-export"));
                route
                    .get("/export/{user}", account::profile::export_download)
                    .middleware(ValidateSignature);
                route
                    .delete("/", account::profile::destroy)
                    .middleware(Throttle::per_minute(5).bucket("profile-destroy"));
            });
        });
    });

    route.group(|route| {
        route.get("/about", info::about);
        route.get("/privacy", info::privacy);
        route.get("/terms", info::terms);
        route.get("/sitemap", info::sitemap::page);
        route.get("/sitemap.xml", info::sitemap::xml);

        route.prefix("/settings").group(|route| {
            route.get("/", account::settings::edit);
            route
                .patch("/", account::settings::update)
                .middleware(Authenticate);
            route
                .delete("/", account::settings::destroy)
                .middleware(Authenticate);
        })
    });

    route.fallback(async || abort(404));
}
