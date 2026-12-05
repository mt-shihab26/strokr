use laravel::inertia::{Page, props, render};

pub async fn sitemap() -> Page {
    render("info/sitemap", props! {})
}
