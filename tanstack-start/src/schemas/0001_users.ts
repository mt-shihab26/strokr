import { sql } from "drizzle-orm";
import { integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";
import { currentTimestampMs } from "./helpers";

export const users = sqliteTable(
    "users",
    {
        id: text().primaryKey(),
        username: text().notNull(),
        email: text().notNull().unique(),
        email_verified: integer({ mode: "boolean" }).default(false).notNull(),
        image: text(),
        bio: text(),
        keyboard: text(),
        country: text(),
        show_on_leaderboard: integer({ mode: "boolean" }).default(true).notNull(),
        created_at: integer({ mode: "timestamp_ms" }).default(currentTimestampMs).notNull(),
        updated_at: integer({ mode: "timestamp_ms" })
            .default(currentTimestampMs)
            .$onUpdate(() => new Date())
            .notNull(),
    },
    (table) => [uniqueIndex("users_username_lower_idx").on(sql`lower(${table.username})`)],
);
