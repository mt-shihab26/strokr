use laravel::{
    VERSION,
    inertia::{Page, props, render},
};

pub async fn show() -> Page {
    render("welcome", props! { version => VERSION })
}
