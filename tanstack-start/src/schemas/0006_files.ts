import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { currentTimestampMs } from "./helpers";

export const fileableTypes = ["users"] as const;

export const files = sqliteTable(
    "files",
    {
        id: text().primaryKey(),
        fileable_type: text({ enum: fileableTypes }).notNull(),
        fileable_id: text().notNull(),
        name: text().notNull(),
        type: text().notNull(),
        size: integer().notNull(),
        public: integer({ mode: "boolean" }).default(false).notNull(),
        created_at: integer({ mode: "timestamp_ms" }).default(currentTimestampMs).notNull(),
        updated_at: integer({ mode: "timestamp_ms" })
            .default(currentTimestampMs)
            .$onUpdate(() => new Date())
            .notNull(),
    },
    (table) => [index("files_fileable_idx").on(table.fileable_type, table.fileable_id)],
);
