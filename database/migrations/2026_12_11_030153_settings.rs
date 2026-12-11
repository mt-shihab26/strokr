use laravel::db::Transaction;

pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("settings", |table| {
            table.uuid("id").primary();
            table.string("mode").default("time");
            table.timestamps();
        })
        .await?;
    Ok(())
}
