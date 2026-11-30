import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { currentTimestampMs } from "./helpers";
import { users } from "./0001_users";

export const files = sqliteTable(
    "files",
    {
        id: text().primaryKey(),
        user_id: text()
            .notNull()
            .references(() => users.id, { onDelete: "cascade" }),
        name: text().notNull(),
        type: text().notNull(),
        size: integer().notNull(),
        created_at: integer({ mode: "timestamp_ms" }).default(currentTimestampMs).notNull(),
        updated_at: integer({ mode: "timestamp_ms" })
            .default(currentTimestampMs)
            .$onUpdate(() => new Date())
            .notNull(),
    },
    (table) => [index("files_user_id_idx").on(table.user_id)],
);
