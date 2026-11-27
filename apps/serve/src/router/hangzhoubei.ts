import { factory } from "@/infra/app-factory";

export const createHangzhoubeiRouter = () => {
  const app = factory.createApp();

  app.post("/webroot/service/:appId/jieshou", async (ctx) => {
    const data = await ctx.req.json();
    const header = ctx.req.header();

    console.log(data, header);

    return ctx.json({});
  });

  return app;
};
