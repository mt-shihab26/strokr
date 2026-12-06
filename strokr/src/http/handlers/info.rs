use laravel::inertia::{Page, props, render};

pub async fn sitemap() -> Page {
    render("info/sitemap", props! {})
}

pub async fn sitemap_xml() -> Page {
    render("info/sitemap-xml", props! {})
}
