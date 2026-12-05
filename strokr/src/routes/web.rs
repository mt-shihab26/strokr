use laravel::{
    abort,
    auth::{Authenticate, RedirectIfAuthenticated},
    http::middleware::PreventRequestForgery,
    prelude::Router,
};

use crate::http::handlers::{auth, info, welcome};

pub fn routes(route: &mut Router) {
    route.get("/", welcome::show);

    route.group(|route| {
        route.get("/sitemap", info::sitemap);
    });

    route.middleware(Authenticate).group(|route| {
        route.post("/logout", auth::logout::action);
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
