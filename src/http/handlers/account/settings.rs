use laravel::inertia::{Page, props, render};

pub async fn edit() -> Page {
    render("account/settings/edit", props! {})
}
