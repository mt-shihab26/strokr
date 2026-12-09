mod inspire;

use laravel::schedule::{Schedule, tasks};

use crate::jobs::prune_expired_exports;

#[tasks]
fn schedule(schedule: &mut Schedule) {
    schedule.command("inspire").hourly();
    schedule.call(prune_expired_exports).hourly();
}
