use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("users", |table| {
            table.id();
            table.string("username").unique();
            table.string("email").unique();
            table.timestamp("email_verified_at").nullable();
            table.string("password");
            table.remember_token();
            table.boolean("show_on_leaderboard").default(false);
            table.boolean("public_profile").default(true);
            table.boolean("show_history").default(false);
            table.string("avatar").nullable();
            table.text("bio").nullable();
            table.string("keyboard").nullable();
            table.timestamps();
        })
        .await?;

    tx.query("UPDATE users SET email_verified_at = NULL WHERE email_verified_at LIKE '$2%'")
        .statement()
        .await?;

    tx.schema()
        .create("sessions", |table| {
            table.string("id").primary();
            table.big_integer("user_id").nullable().index();
            table.string("ip_address").length(45).nullable();
            table.text("user_agent").nullable();
            table.long_text("payload");
            table.timestamp("last_activity").index();
        })
        .await
}
