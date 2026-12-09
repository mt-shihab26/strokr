use laravel::{
    abort,
    auth::{Authenticate, RedirectIfAuthenticated, RequireVerifiedEmail},
    http::middleware::{PreventRequestForgery, Throttle, ValidateSignature},
    prelude::Router,
};

use crate::http::handlers::{auth, home, info, profile};

pub fn routes(route: &mut Router) {
    route.get("/", home::index);

    route.group(|route| {
        route.get("/about", info::about);
        route.get("/privacy", info::privacy);
        route.get("/terms", info::terms);
        route.get("/sitemap", info::sitemap::page);
        route.get("/sitemap.xml", info::sitemap::xml);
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
            route.get("/", profile::index);
            route.get("/edit", profile::edit);
            route
                .patch("/email", profile::email_update)
                .middleware(Throttle::per_minute(3).bucket("profile-email"));

            route.middleware(RequireVerifiedEmail).group(|route| {
                route.patch("/avatar", profile::avatar_update);
                route.delete("/avatar", profile::avatar_destroy);
                route.patch("/", profile::update);
                route.patch("/password", profile::password_update);
                route.patch("/privacy", profile::privacy_update);
                route
                    .post("/export", profile::export)
                    .middleware(Throttle::per_hour(3).bucket("profile-export"));
                route
                    .get("/export/{user}", profile::export_download)
                    .middleware(ValidateSignature);
                route
                    .delete("/", profile::destroy)
                    .middleware(Throttle::per_minute(5).bucket("profile-destroy"));
            });
        });
    });

    route.middleware(RedirectIfAuthenticated).group(|route| {
        route.prefix("/login").group(|route| {
            route.get("/", auth::login::create);
            route.post("/", auth::login::store);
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

    route
        .fallback(async || abort(404))
        .without_middleware::<PreventRequestForgery>();
}
