use laravel::{
    VERSION, abort,
    prelude::{Json, Router},
};
use serde_json::json;

pub fn routes(route: &mut Router) {
    route.get("/version", async || Json(json!({ "laravel": VERSION })));

    route.fallback(async || abort(404));
}
