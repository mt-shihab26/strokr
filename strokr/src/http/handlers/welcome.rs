use laravel::VERSION;
use laravel::inertia::{Page, props, render};

pub async fn show() -> Page {
    render("welcome", props! { version => VERSION })
}
