import { factory } from "@/infra/app-factory";

export const createHtmlApp = () => {
  const app = factory.createApp();

  app.get("/", (c) => {
    return c.html(
      <html>
        <body>
          <h1>HTML</h1>
        </body>
      </html>,
    );
  });

  return app;
};
