use laravel::{
    Result, config,
    inertia::{Middleware, Props, props},
    prelude::Request,
};
use serde_json::json;

use crate::models::{Setting, User};

pub struct HandleInertiaRequests;

impl Middleware for HandleInertiaRequests {
    async fn share(&self, request: &Request) -> Result<Props> {
        let user = request.user::<User>().await?;

        let setting = match &user {
            Some(user) => user.setting().first().await?,
            None => None,
        };

        let setting = match setting {
            Some(setting) => setting,
            None => Setting::defaults(),
        };

        Ok(props! {
            shared => json!({
                "name": config().app.name.clone(),
                "user": user,
                "setting": setting,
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
