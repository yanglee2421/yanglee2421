import { container } from "@/features";
import { createAnkangRouter } from "@/router/ankang";
import { serve } from "@hono/node-server";
import { schema } from "@yanglee2421/db";
import { logger } from "hono/logger";
import { factory } from "./infra/app-factory";
import { createHangzhoubeiRouter } from "./router/hangzhoubei";
import { createPgApp } from "./router/pg";

const main = async () => {
  const app = factory.createApp();
  const ankang = createAnkangRouter();
  const hangzhoubei = createHangzhoubeiRouter();
  const pgapp = createPgApp();

  app.use(logger());
  app.route("/", ankang);
  app.route("/", hangzhoubei);
  app.route("/pg", pgapp);
  app.get("/", async (c) => {
    const db = container.cradle.db.client;
    const rows = await db.select().from(schema.users);

    return c.json({ rows });
  });

  const server = serve({ ...app, port: 8080, hostname: "127.0.0.1" }, (info) => {
    console.log(info);
  });

  return server;
};

void main();
