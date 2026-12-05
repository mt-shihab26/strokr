use laravel::{
    Result,
    inertia::{Middleware, Props, props},
    prelude::Request,
};

use crate::models::User;

pub struct HandleInertiaRequests;

impl Middleware for HandleInertiaRequests {
    async fn share(&self, request: &Request) -> Result<Props> {
        Ok(props! {
            name => laravel::config().app.name.clone(),
            status => request.session().ok().and_then(|session| session.get::<String>("status")),
            user => request.user::<User>().await?,
        })
    }

    fn error_page(&self) -> Option<&str> {
        Some("error")
    }
}
