use laravel::{
    Result,
    inertia::{Page, props, render},
    prelude::{Redirect, Valid},
};

pub async fn edit() -> Page {
    render("account/settings/edit", props! {})
}

#[laravel::input]
#[validate(authenticated)]
pub struct Update {}

pub async fn update(Valid(_form): Valid<Update>) -> Result<Redirect> {
    Ok(Redirect::back().with("success", "Settings updated."))
}
