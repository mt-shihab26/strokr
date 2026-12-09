use laravel::{
    VERSION, auth,
    inertia::{Page, props, render},
};

#[auth::page(home)]
pub async fn index() -> Page {
    render("home/index", props! { version => VERSION })
}
