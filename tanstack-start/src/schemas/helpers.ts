import { sql } from "drizzle-orm";

export const currentTimestampMs = sql`(cast(unixepoch('subsecond') * 1000 as integer))`;
