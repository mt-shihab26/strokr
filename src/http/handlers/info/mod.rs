use laravel::inertia::{Page, props, render};

pub async fn about() -> Page {
    render("info/about", props! {})
}

pub async fn privacy() -> Page {
    render("info/privacy", props! {})
}

pub async fn terms() -> Page {
    render("info/terms", props! {})
}

pub mod sitemap;
