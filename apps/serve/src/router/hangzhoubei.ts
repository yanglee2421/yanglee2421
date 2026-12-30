import { factory } from "@/infra/app-factory";
import fs from "node:fs";
import path from "node:path";
import url from "node:url";

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const createHangzhoubeiRouter = () => {
  const app = factory.createApp();

  app.post("/webroot/service/:appId/jieshou", async (ctx) => {
    const data = await ctx.req.json();
    const header = ctx.req.header();

    console.log(data, header);

    if (data.img1_lj) {
      const buffer = Buffer.from(data.img1_lj, "base64");
      const filePath = path.join(__dirname, "test.bmp");
      await fs.promises.writeFile(filePath, buffer);
    }

    return ctx.json({});
  });

  app.post("/webroot/service/:appId/bcxcsbtstsjl", async (ctx) => {
    const data = await ctx.req.json();
    const header = ctx.req.header();

    console.log(data, header);

    return ctx.json({});
  });

  app.post("/webroot/service/:appId/bcwjcsbtsndjy", async (ctx) => {
    const data = await ctx.req.json();
    const header = ctx.req.header();

    console.log(data, header);

    return ctx.json({});
  });
  app.post("/webroot/service/:appId/bcwjctjdxnjy", async (ctx) => {
    const data = await ctx.req.json();
    const header = ctx.req.header();

    console.log(data, header);

    return ctx.json({});
  });

  return app;
};
