use laravel::{
    VERSION, auth,
    inertia::{Page, props, render},
};

#[auth::page(home)]
pub async fn show() -> Page {
    render("welcome", props! { version => VERSION })
}
