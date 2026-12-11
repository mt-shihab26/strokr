use laravel::db::Transaction;

use crate::enums::settings::{SettingDuration, SettingMode};

pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("settings", |table| {
            table.uuid("id").primary();
            table.string("mode").default(SettingMode::Time.as_str());
            table.integer("duration").default(SettingDuration::DEFAULT.value());
            table.timestamps();
        })
        .await?;
    Ok(())
}
