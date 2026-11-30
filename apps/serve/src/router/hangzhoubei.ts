import { factory } from "@/infra/app-factory";

export const createHangzhoubeiRouter = () => {
  const app = factory.createApp();

  app.post("/webroot/service/:appId/jieshou", async (ctx) => {
    const data = await ctx.req.json();
    const header = ctx.req.header();

    console.log(data, header);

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
