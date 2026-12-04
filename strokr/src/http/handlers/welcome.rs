use laravel::inertia::{Page, props, render};

pub async fn show() -> Page {
    render("welcome", props! { laravelVersion => laravel::VERSION })
}
