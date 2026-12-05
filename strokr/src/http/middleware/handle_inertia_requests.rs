use laravel::{
    Result,
    inertia::{Middleware, Props, props},
    prelude::Request,
};
use serde_json::json;

use crate::models::User;

pub struct HandleInertiaRequests;

impl Middleware for HandleInertiaRequests {
    async fn share(&self, request: &Request) -> Result<Props> {
        Ok(props! {
            name => laravel::config().app.name.clone(),
            user => request.user::<User>().await?,
            flash => json!({
                "success": request.session().ok().and_then(|session| session.get::<String>("success")),
                "error": request.session().ok().and_then(|session| session.get::<String>("error")),
                "info": request.session().ok().and_then(|session| session.get::<String>("info")),
            }),
        })
    }

    fn error_page(&self) -> Option<&str> {
        Some("error")
    }
}
