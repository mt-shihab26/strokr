use laravel::{
    http::Response,
    inertia::{Page, props, render},
};

use crate::config::sitemap::groups;

pub async fn page() -> Page {
    render("info/sitemap", props! {  groups => groups() })
}

pub async fn xml() -> Response {
    let app_url = std::env::var("APP_URL").unwrap_or_else(|_| "".into());

    let urls = groups()
        .as_array()
        .into_iter()
        .flatten()
        .flat_map(|group| group["links"].as_array().into_iter().flatten())
        .filter_map(|link| link["href"].as_str())
        .filter(|href| !href.ends_with(".xml"))
        .map(|href| {
            format!(
                "    <url><loc>{}{}</loc></url>",
                xml_escape(&app_url),
                xml_escape(href)
            )
        })
        .collect::<Vec<_>>()
        .join("\n");

    let xml = format!(
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n{urls}\n</urlset>"
    );

    Response::new(xml)
        .with_header("content-type", "text/xml; charset=utf-8")
        .with_header("content-disposition", "inline")
}

fn xml_escape(value: &str) -> String {
    value
        .replace('&', "&amp;")
        .replace('<', "&lt;")
        .replace('>', "&gt;")
        .replace('"', "&quot;")
        .replace('\'', "&apos;")
}
