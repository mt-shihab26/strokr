use laravel::{abort, http::middleware::PreventRequestForgery, prelude::Router};

use crate::http::handlers::{auth, welcome};

pub fn routes(route: &mut Router) {
    route.get("/", welcome::show);

    route.get("/login", auth::login::show);
    route.post("/login", auth::login::store);

    route
        .fallback(async || abort(404))
        .without_middleware::<PreventRequestForgery>();
}
