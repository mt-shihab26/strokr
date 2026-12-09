use laravel::{
    Result, config,
    inertia::{Middleware, Props, props},
    prelude::Request,
};
use serde_json::json;

use crate::models::User;

pub struct HandleInertiaRequests;

impl Middleware for HandleInertiaRequests {
    async fn share(&self, request: &Request) -> Result<Props> {
        Ok(props! {
            shared => json!({
                "name": config().app.name.clone(),
                "auth" :{
                    "user": request.user::<User>().await?,
                },
                "flash": {
                    "success": request.session().ok().and_then(|session| session.get::<String>("success")),
                    "error": request.session().ok().and_then(|session| session.get::<String>("error")),
                    "info": request.session().ok().and_then(|session| session.get::<String>("info")),
                }
            }),
        })
    }

    fn error_page(&self) -> Option<&str> {
        Some("error")
    }
}
