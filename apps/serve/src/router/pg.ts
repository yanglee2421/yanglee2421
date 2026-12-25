import { factory } from "@/infra/app-factory";
import { drizzle } from "drizzle-orm/postgres";
import { DATABASE_URL, relations, schema } from "pgsql";

export const createPgApp = () => {
  const app = factory.createApp();

  app.get("/", async (c) => {
    const db = drizzle(DATABASE_URL, { relations });
    const list = await db.select().from(schema.userTable);

    return c.json({ list });
  });

  return app;
};
