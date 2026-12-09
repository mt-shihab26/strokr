use laravel::{
    console::{Console, command},
    container::Inject,
    foundation::Inspiring,
};

#[command("inspire")]
async fn inspire(console: &mut Console, inspiring: Inject<Inspiring>) {
    console.line(inspiring.quote());
}
