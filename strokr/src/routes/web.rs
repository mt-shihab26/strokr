use laravel::{abort, http::middleware::PreventRequestForgery, prelude::Router};

use crate::http::handlers::welcome;

pub fn routes(route: &mut Router) {
    route.get("/", welcome::show);

    route
        .fallback(async || abort(404))
        .without_middleware::<PreventRequestForgery>();
}
