use laravel::{
    VERSION,
    prelude::{Json, Router},
};
use serde_json::json;

pub fn routes(route: &mut Router) {
    route.get("/version", async || Json(json!({ "laravel": VERSION })));
}
