import { defineConfig } from "drizzle-kit";

// const url = process.env.DATABASE_URL!
const url = "postgresql://admin:123456@localhost:6543/mydatabase";

export default defineConfig({
  schema: "./src/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: { url },
});
