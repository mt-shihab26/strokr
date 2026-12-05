use laravel::{abort, http::middleware::PreventRequestForgery, prelude::Router};

use crate::http::handlers::{auth, welcome};

pub fn routes(route: &mut Router) {
    route.get("/", welcome::show);

    route.prefix("/login").group(|route| {
        route.get("/", auth::login::create);
        route.post("/", auth::login::store);
    });

    route.prefix("/signup").group(|route| {
        route.get("/", auth::signup::create);
        route.post("/", auth::signup::store);
    });

    route
        .fallback(async || abort(404))
        .without_middleware::<PreventRequestForgery>();
}
