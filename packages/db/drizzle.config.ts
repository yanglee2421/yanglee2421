import { defineConfig } from "drizzle-kit";
import { DB_PATH } from "./src/contants.ts";

export default defineConfig({
  schema: "./src/schema.ts",
  out: "./drizzle/migrations",
  dialect: "sqlite",
  dbCredentials: {
    url: DB_PATH,
  },
});
