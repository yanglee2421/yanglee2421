import { defineConfig } from "drizzle-kit";
import { DATABASE_URL as url } from "./src/constants.ts";

// const url = process.env.DATABASE_URL!

export default defineConfig({
  schema: "./src/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: { url },
});
