import { createAnkangRouter } from "@/router/ankang";
import { serve } from "@hono/node-server";
import { logger } from "hono/logger";
import { factory } from "./infra/app-factory";
import { createHangzhoubeiRouter } from "./router/hangzhoubei";
import { createHtmlApp } from "./router/html";
import { createPgApp } from "./router/pg";

const main = async () => {
  const app = factory.createApp();
  const ankang = createAnkangRouter();
  const hangzhoubei = createHangzhoubeiRouter();
  const pgapp = createPgApp();
  const htmlApp = createHtmlApp();

  app.use(logger());
  app.route("/", ankang);
  app.route("/", hangzhoubei);
  app.route("/pg", pgapp);
  app.route("/", htmlApp);

  const server = serve({ ...app, port: 8080, hostname: "127.0.0.1" }, (info) => {
    console.log(info);
  });

  return server;
};

void main();
