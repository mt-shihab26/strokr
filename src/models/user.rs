use laravel::{
    auth::{Authenticatable, MustVerifyEmail, RememberToken},
    hash::PasswordHash,
    mail::Address,
    model::{Faker, HasOne, IntoCreate, create, factory, model},
    notification::ReceivesMail,
    now,
    str::Uuid,
    time::Timestamp,
};

use crate::models::Setting;

#[model]
#[derive(Authenticatable, MustVerifyEmail)]
pub struct User {
    pub id: Uuid,
    pub username: String,
    pub email: String,
    pub email_verified_at: Option<Timestamp>,
    #[serde(skip)]
    pub password: PasswordHash,
    #[serde(skip)]
    pub remember_token: Option<RememberToken>,
    #[default]
    pub show_on_leaderboard: bool,
    #[default]
    pub public_profile: bool,
    #[default]
    pub show_history: bool,
    pub avatar: Option<String>,
    pub bio: Option<String>,
    pub keyboard: Option<String>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[has_one]
    pub setting: HasOne<Setting>,
}

impl User {
    pub const AVATAR_DIRECTORY: &str = "avatars";
    pub const EXPORT_DIRECTORY: &str = "exports";

    pub fn export_path(&self) -> String {
        format!("{}/{}.zip", Self::EXPORT_DIRECTORY, self.id)
    }

    pub fn export_entry(&self, name: &str) -> String {
        format!("{}/{name}", self.id)
    }
}

impl From<&User> for Address {
    fn from(user: &User) -> Self {
        Address::new(&user.email).with_name(&user.username)
    }
}

impl ReceivesMail for User {
    fn mail_address(&self) -> Option<Address> {
        Some(self.into())
    }
}

#[factory(User)]
pub struct UserFactory;

impl UserFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<User> {
        create!(User {
            username: fake.name(),
            email: fake.unique().email(),
            email_verified_at: now(),
            password: "password",
            show_on_leaderboard: false,
            public_profile: true,
            show_history: false,
        })
    }

    pub fn unverified(self) -> Self {
        self.state(|user, _| user.email_verified_at(None::<Timestamp>))
    }
}
