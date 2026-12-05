use laravel::inertia::{Page, props, render};

pub async fn sitemap() -> Page {
    render("sitemap", props! {})
}
