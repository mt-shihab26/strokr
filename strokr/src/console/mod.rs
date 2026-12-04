mod inspire;

use laravel::schedule::{Schedule, tasks};

#[tasks]
fn schedule(schedule: &mut Schedule) {
    schedule.command("inspire").hourly();
}
