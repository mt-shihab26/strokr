use laravel::db::Transaction;

use crate::enums::{
    SettingCaret, SettingDailyGoal, SettingDuration, SettingErrorSound, SettingFocusMode, SettingFontSize, SettingKeySound, SettingLanguage, SettingLayout, SettingLiveStats, SettingMode, SettingQuickRestart, SettingReminder, SettingStopOnError, SettingTargetSpeed, SettingVolume, SettingWordCount,
};

pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("settings", |table| {
            table.uuid("id").primary();
            table
                .foreign_uuid("user_id")
                .references("users")
                .cascade_on_delete();
            table.unique(["user_id"]);
            table.string("mode").default(SettingMode::DEFAULT.value());
            table
                .string("duration")
                .default(SettingDuration::DEFAULT.value());
            table
                .string("words")
                .default(SettingWordCount::DEFAULT.value());
            table
                .string("language")
                .default(SettingLanguage::DEFAULT.value());
            table.string("layout").default(SettingLayout::DEFAULT.value());
            table
                .string("stop_on_error")
                .default(SettingStopOnError::DEFAULT.value());
            table
                .string("quick_restart")
                .default(SettingQuickRestart::DEFAULT.value());
            table
                .string("live_stats")
                .default(SettingLiveStats::DEFAULT.value());
            table
                .string("focus_mode")
                .default(SettingFocusMode::DEFAULT.value());
            table
                .string("font_size")
                .default(SettingFontSize::DEFAULT.value());
            table.string("caret").default(SettingCaret::DEFAULT.value());
            table
                .string("daily_goal")
                .default(SettingDailyGoal::DEFAULT.value());
            table
                .string("target_speed")
                .default(SettingTargetSpeed::DEFAULT.value());
            table
                .string("reminder")
                .default(SettingReminder::DEFAULT.value());
            table
                .string("key_sound")
                .default(SettingKeySound::DEFAULT.value());
            table
                .string("error_sound")
                .default(SettingErrorSound::DEFAULT.value());
            table.string("volume").default(SettingVolume::DEFAULT.value());
            table.timestamps();
        })
        .await?;
    Ok(())
}
