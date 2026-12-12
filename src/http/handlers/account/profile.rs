use laravel::{
    Result, abort_unless,
    auth::{Auth, EmailVerification},
    hash::Password,
    http::UploadedFile,
    inertia::{Inertia, Page, props, render},
    input,
    model::update,
    prelude::{Authenticated, Params, Redirect, Valid},
    storage::{self, FileResponse},
    str::Uuid,
    validation::invalid,
};

use crate::{http::handlers::home, jobs::ExportUserData, models::User};

pub async fn index(Authenticated(user): Authenticated<User>) -> Page {
    render("account/profile/index", props! { user => user })
}

pub async fn edit(Authenticated(user): Authenticated<User>) -> Page {
    render("account/profile/edit", props! { user => user })
}

#[laravel::input]
#[validate(authenticated)]
pub struct AvatarUpdate {
    #[validate(
        required,
        image,
        mimes("png", "jpg", "jpeg", "webp"),
        max_kilobytes(2048)
    )]
    avatar: UploadedFile,
}

pub async fn avatar_update(
    Authenticated(mut user): Authenticated<User>,
    Valid(form): Valid<AvatarUpdate>,
) -> Result<Redirect> {
    let path = form
        .avatar
        .store(User::AVATAR_DIRECTORY)
        .disk("public")
        .await?;

    let old = user.avatar.clone();

    if let Err(error) = update!(user { avatar: &path }).await {
        storage::disk("public")?.delete(&path).await?;
        return Err(error);
    }

    if let Some(old) = old {
        storage::disk("public")?.delete(&old).await?;
    }

    Ok(Redirect::back().with("success", "Avatar updated."))
}

pub async fn avatar_destroy(Authenticated(mut user): Authenticated<User>) -> Result<Redirect> {
    let Some(path) = user.avatar.clone() else {
        return Ok(Redirect::back());
    };

    update!(user { avatar: None }).await?;
    storage::disk("public")?.delete(&path).await?;

    Ok(Redirect::back().with("success", "Avatar removed."))
}

#[input(fills = User)]
#[validate(authenticated)]
pub struct Update {
    #[transform(lowercase)]
    #[validate(
        required,
        min_length(3),
        max_length(32),
        alpha_dash,
        ascii,
        unique(User::username, ignore = user)
    )]
    username: String,
    #[validate(max_length(160))]
    bio: Option<String>,
    #[validate(max_length(100))]
    keyboard: Option<String>,
}

pub async fn update(
    Authenticated(mut user): Authenticated<User>,
    Valid(form): Valid<Update>,
) -> Result<Redirect> {
    update!(user { ..form }).await?;

    Ok(Redirect::back().with("success", "Profile updated."))
}

#[input]
#[validate(authenticated)]
pub struct EmailUpdate {
    #[transform(lowercase)]
    #[validate(required, email, max_length(255), unique(User::email, ignore = user))]
    email: String,
    #[validate(required, current_password)]
    current_password: Password,
}

pub async fn email_update(
    Authenticated(mut user): Authenticated<User>,
    verification: EmailVerification<User>,
    Valid(form): Valid<EmailUpdate>,
) -> Result<Redirect> {
    update!(user {
        email: &form.email,
        email_verified_at: None
    })
    .await?;

    verification.send_link(&user).await?;

    Ok(Redirect::back().with("success", "Email updated. Check your inbox to verify it."))
}

#[input]
#[validate(authenticated)]
pub struct PasswordUpdate {
    #[validate(required, current_password)]
    current_password: Password,
    #[validate(required, password, confirmed)]
    password: Password,
}

pub async fn password_update(
    auth: Auth<User>,
    Valid(form): Valid<PasswordUpdate>,
) -> Result<Redirect> {
    auth.update_password(&form.password).await?;

    Ok(Redirect::back().with("success", "Password updated."))
}

#[input(fills = User)]
#[validate(authenticated)]
pub struct PrivacyUpdate {
    show_on_leaderboard: bool,
    public_profile: bool,
    show_history: bool,
}

pub async fn privacy_update(
    Authenticated(mut user): Authenticated<User>,
    Valid(form): Valid<PrivacyUpdate>,
) -> Result<Redirect> {
    update!(user { ..form }).await?;

    Ok(Redirect::back().with("success", "Privacy settings saved."))
}

pub async fn export(Authenticated(user): Authenticated<User>) -> Result<Redirect> {
    let message = format!(
        "We're preparing your data. It'll arrive at {} shortly.",
        user.email
    );

    ExportUserData { user_id: user.id }.dispatch().await?;

    Ok(Redirect::back().with("success", message))
}

pub async fn export_download(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<Uuid>,
) -> Result<FileResponse> {
    abort_unless(user.id == id, 403)?;

    storage::download(&user.export_path())
}

#[input]
#[validate(authenticated)]
pub struct DeleteForm {
    #[transform(lowercase)]
    #[validate(required)]
    username: String,
    #[validate(required, current_password)]
    current_password: Password,
}

pub async fn destroy(
    auth: Auth<User>,
    inertia: Inertia,
    Authenticated(user): Authenticated<User>,
    form: Valid<DeleteForm>,
) -> Result<Redirect> {
    if form.username != user.username {
        invalid!(username => "That doesn't match your username.");
    }

    let export = user.export_path();
    let avatar = user.avatar.clone();

    user.delete().await?;
    auth.logout().await?;
    inertia.clear_history();

    storage::delete(&export).await?;

    if let Some(avatar) = avatar {
        storage::disk("public")?.delete(&avatar).await?;
    }

    Ok(Redirect::route(home::index, ()).with("success", "Your account has been deleted."))
}
