import { index, integer, primaryKey, sqliteTable, text } from "drizzle-orm/sqlite-core";

export type User = typeof users.$inferSelect;
export type Session = typeof sessions.$inferSelect;

export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name"),
  email: text("email"),
  password: text("password"),
  createdAt: integer("createdAt", { mode: "timestamp" }).$default(() => new Date()),
  updatedAt: integer("updatedAt", { mode: "timestamp" }).$onUpdate(() => new Date()),
});

export const sessions = sqliteTable(
  "sessions",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    userId: integer("userId").notNull(),
    expiresAt: integer("expiresAt", { mode: "timestamp" }),
    createdAt: integer("createdAt", { mode: "timestamp" }).$default(() => new Date()),
    updatedAt: integer("updatedAt", { mode: "timestamp" }).$onUpdate(() => new Date()),
  },
  (table) => [index("idx_sessions_expiresAt").on(table.expiresAt)],
);

export const profiles = sqliteTable("profile", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: integer("userId").notNull(),
});

export const organizations = sqliteTable("organizations", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name"),
});

export const userToOrganization = sqliteTable(
  "userToOrganization",
  {
    userId: integer("userId")
      .notNull()
      .references(() => users.id),
    organizationId: integer("organizationId")
      .notNull()
      .references(() => organizations.id),
  },
  (t) => [primaryKey({ columns: [t.userId, t.organizationId] })],
);
