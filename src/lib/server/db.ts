import { mkdirSync } from "fs";
import { dirname } from "path";
import { drizzle } from "drizzle-orm/node-sqlite";

export const dbFileName = ".data/db/data.sqlite";

mkdirSync(dirname(dbFileName), { recursive: true });

export const db = drizzle(dbFileName);

db.$client.exec("PRAGMA foreign_keys = ON");
