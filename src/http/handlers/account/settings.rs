use laravel::{
    inertia::{Page, props, render},
    prelude::Authenticated,
};

use crate::models::User;

pub async fn edit(Authenticated(user): Authenticated<User>) -> Page {
    render("account/settings/edit", props! { user => user })
}
