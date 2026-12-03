import { defineConfig } from "drizzle-kit";
import { dbFileName } from "./src/lib/server/db";

export default defineConfig({
    dialect: "sqlite",
    schema: "./src/schemas/index.ts",
    out: "./drizzle",
    dbCredentials: {
        url: dbFileName,
    },
});
