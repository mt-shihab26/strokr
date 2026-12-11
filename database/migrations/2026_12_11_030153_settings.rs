use laravel::db::Transaction;

use crate::enums::settings::{
    SettingDuration, SettingLanguage, SettingLayout, SettingMode, SettingWordCount,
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
                .integer("duration")
                .default(SettingDuration::DEFAULT.value());
            table
                .integer("words")
                .default(SettingWordCount::DEFAULT.value());
            table
                .string("language")
                .default(SettingLanguage::DEFAULT.value());
            table.string("layout").default(SettingLayout::DEFAULT.value());
            table.timestamps();
        })
        .await?;
    Ok(())
}
