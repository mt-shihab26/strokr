use laravel::{
    abort,
    auth::{Authenticate, RedirectIfAuthenticated},
    http::middleware::{PreventRequestForgery, Throttle},
    prelude::Router,
};

use crate::http::handlers::{auth, home, info, profile};

pub fn routes(route: &mut Router) {
    route.get("/", home::index);

    route.group(|route| {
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
                .post("/export", profile::export)
                .middleware(Throttle::per_hour(3).bucket("profile-export"));
            route
                .post("/delete", profile::delete)
                .middleware(Throttle::per_hour(3).bucket("profile-delete"));
        });
    });

    route.middleware(RedirectIfAuthenticated).group(|route| {
        route.prefix("/login").group(|route| {
            route.get("/", auth::login::create);
            route.post("/", auth::login::store);
        });

        route.prefix("/signup").group(|route| {
            route.get("/", auth::signup::create);
            route.post("/", auth::signup::store);
        });

        route.prefix("/forgot-password").group(|route| {
            route.get("/", auth::forgot::create);
            route.post("/", auth::forgot::store);
        });

        route.prefix("/reset-password").group(|route| {
            route.get("/{token}", auth::reset::create);
            route.post("/", auth::reset::store);
        });
    });

    route
        .fallback(async || abort(404))
        .without_middleware::<PreventRequestForgery>();
}
