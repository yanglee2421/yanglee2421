import { eq } from "drizzle-orm";
import {
  boolean,
  decimal,
  foreignKey,
  index,
  integer,
  pgEnum,
  pgTable,
  pgView,
  primaryKey,
  QueryBuilder,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export type User = typeof userTable.$inferSelect;
export type UserView = typeof userView.$inferSelect;
export type Cabinet = typeof cabinetTable.$inferSelect;
export type Socket = typeof socketTable.$inferSelect;
export type Session = typeof sessionTable.$inferSelect;
export type UserFeedback = typeof userFeedbackTable.$inferSelect;
export type Order = typeof orderTable.$inferSelect;
export type PaymentRecord = typeof paymentRecordTable.$inferSelect;

export const socketTypeEnum = pgEnum("socket_type", ["fast", "slow", "compatible"]);
export const socketStatusEnum = pgEnum("socket_status", [
  "available",
  "in_use",
  "fault",
  "maintenance",
]);
export const cabinetStatusEnum = pgEnum("cabinet_status", ["available", "maintenance", "fault"]);
export const paymentStatusEnum = pgEnum("payment_status", [
  "pending",
  "paid",
  "failed",
  "refunded",
]);
export const orderStatusEnum = pgEnum("order_status", [
  "pending",
  "in_progress",
  "completed",
  "cancelled",
]);
export const paymentTypeEnum = pgEnum("payment_type", ["charge_balance", "wechat_pay", "ali_pay"]);
export const deviceMaintenanceTypeEnum = pgEnum("device_maintenance_type", [
  "fault_report",
  "routine_maintenance",
  "fault_repair",
]);
export const deviceMaintenanceStatusEnum = pgEnum("device_maintenance_status", [
  "pending",
  "in_progress",
  "completed",
]);
export const userFeedbackEnum = pgEnum("user_feedback_status", ["pending", "replied", "resolved"]);
export const ownershipTypeEnum = pgEnum("ownership_type", ["organization", "user"]);

export const userTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  phone: text().notNull().unique(),
  password: text(),
  nickname: text(),
  real_name: text(),
  balance: decimal({ precision: 10, scale: 2 }).notNull().default("0.00"),
  status: boolean().notNull().default(true),
  create_time: timestamp({ withTimezone: true, mode: "string" }).notNull().defaultNow(),
  update_time: timestamp({ withTimezone: true, mode: "string" })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date().toISOString()),

  subject_id: integer()
    .notNull()
    .references(() => ownerSubjectTable.id),
});

export const sessionTable = pgTable(
  "sessions",
  {
    id: uuid().primaryKey().defaultRandom(),
    expires_at: timestamp({ withTimezone: true, mode: "string" }).notNull(),
    create_time: timestamp({ withTimezone: true, mode: "string" }).notNull().defaultNow(),
    update_time: timestamp({ withTimezone: true, mode: "string" })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date().toISOString()),

    user_id: integer()
      .notNull()
      .references(() => userTable.id),
  },
  (table) => [
    index("idx_sessions_user_id").on(table.user_id),
    index("idx_sessions_expires_at").on(table.expires_at),
  ],
);

export const cabinetTable = pgTable("cabinets", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  cabinet_code: text().notNull().unique(),
  province: text(),
  city: text(),
  district: text(),
  detail_address: text(),
  longitude: decimal({ precision: 10, scale: 6 }),
  latitude: decimal({ precision: 10, scale: 6 }),
  status: cabinetStatusEnum().notNull().default("available"),
  create_time: timestamp({ withTimezone: true, mode: "string" }).notNull().defaultNow(),
  update_time: timestamp({
    withTimezone: true,
    mode: "string",
  })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date().toISOString()),

  owner_subject_id: integer()
    .notNull()
    .references(() => ownerSubjectTable.id),
});

export const socketTable = pgTable("sockets", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  socket_code: text().notNull().unique(),
  socket_type: socketTypeEnum().notNull().default("slow"),
  rated_voltage: decimal({ precision: 5, scale: 1 }).notNull(),
  rated_current: decimal({ precision: 5, scale: 1 }).notNull(),
  rated_power: decimal({ precision: 5, scale: 1 }).notNull(),
  status: socketStatusEnum().notNull().default("available"),
  last_used_time: timestamp({ withTimezone: true, mode: "string" }),
  fault_note: text(),
  create_time: timestamp({ withTimezone: true, mode: "string" }).notNull().defaultNow(),
  update_time: timestamp({ withTimezone: true, mode: "string" })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date().toISOString()),

  cabinet_id: integer()
    .notNull()
    .references(() => cabinetTable.id),
});

export const socketRunningRecordTable = pgTable("socket_running_records", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  record_time: timestamp({ withTimezone: true, mode: "string" }),
  real_voltage: decimal({ precision: 5, scale: 1 }),
  real_current: decimal({ precision: 5, scale: 1 }),
  real_power: decimal({ precision: 5, scale: 1 }),
  current_kwh: decimal({ precision: 10, scale: 2 }),
  temperature: decimal({ precision: 4, scale: 1 }),

  socket_id: integer()
    .notNull()
    .references(() => socketTable.id),
  order_id: integer().references(() => orderTable.id),
});

export const orderTable = pgTable("orders", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  order_status: orderStatusEnum().notNull().default("pending"),
  start_time: timestamp({ withTimezone: true, mode: "string" }),
  end_time: timestamp({ withTimezone: true, mode: "string" }),
  total_kwh: decimal({ precision: 10, scale: 2 }).default("0.00"),
  total_amount: decimal({ precision: 10, scale: 2 }).default("0.00"),
  paid_amount: decimal({ precision: 10, scale: 2 }).default("0.00"),
  payment_status: paymentStatusEnum().notNull().default("pending"),
  create_time: timestamp({ withTimezone: true, mode: "string" }).notNull().defaultNow(),
  update_time: timestamp({ withTimezone: true, mode: "string" })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date().toISOString()),

  user_id: integer()
    .notNull()
    .references(() => userTable.id),
  cabinet_id: integer().references(() => cabinetTable.id),
  socket_id: integer().references(() => socketTable.id),
});

export const paymentRecordTable = pgTable("payment_records", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  payment_amount: decimal({ precision: 10, scale: 2 }),
  payment_type: paymentTypeEnum().notNull().default("charge_balance"),
  payment_status: paymentStatusEnum().notNull().default("pending"),
  transaction_id: text(),
  create_time: timestamp({ withTimezone: true, mode: "string" }).notNull().defaultNow(),

  order_id: integer()
    .notNull()
    .references(() => orderTable.id),
  user_id: integer().references(() => userTable.id),
});

export const deviceMaintenanceTable = pgTable("device_maintenance", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  type: deviceMaintenanceTypeEnum().notNull().default("fault_report"),
  content: text(),
  status: deviceMaintenanceStatusEnum().notNull().default("pending"),
  handle_time: timestamp({ withTimezone: true, mode: "string" }),
  create_time: timestamp({ withTimezone: true, mode: "string" }).notNull().defaultNow(),

  handler_id: integer().references(() => userTable.id),
  cabinet_id: integer().references(() => cabinetTable.id),
  socket_id: integer()
    .notNull()
    .references(() => socketTable.id),
});

export const userFeedbackTable = pgTable("user_feedback", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  content: text(),
  status: userFeedbackEnum().notNull().default("pending"),
  reply_content: text(),
  create_time: timestamp({ withTimezone: true, mode: "string" }).notNull().defaultNow(),

  user_id: integer().references(() => userTable.id),
  cabinet_id: integer(),
  socket_id: integer(),
  order_id: integer(),
});

export const organizationTable = pgTable(
  "organizations",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: text().notNull().unique(),

    parent_id: integer(),
    subject_id: integer()
      .notNull()
      .references(() => ownerSubjectTable.id),
  },
  (table) => [
    foreignKey({
      columns: [table.parent_id],
      foreignColumns: [table.id],
    }),
  ],
);

export const ownerSubjectTable = pgTable("owner_subjects", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  type: ownershipTypeEnum().notNull(),
});

export const roleTable = pgTable("roles", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: text().notNull().unique(),
  description: text(),
});

export const userOrganizationRole = pgTable(
  "user_organization_role",
  {
    user_id: integer()
      .notNull()
      .references(() => userTable.id),
    org_id: integer()
      .notNull()
      .references(() => organizationTable.id),
    role_id: integer()
      .notNull()
      .references(() => roleTable.id),
  },
  (table) => [primaryKey({ columns: [table.user_id, table.org_id, table.role_id] })],
);

export const userOrganizationCabinet = pgTable(
  "user_organization_cabinet",
  {
    user_id: integer()
      .notNull()
      .references(() => userTable.id),
    org_id: integer()
      .notNull()
      .references(() => organizationTable.id),
    cabinet_id: integer()
      .notNull()
      .references(() => cabinetTable.id),
  },
  (table) => [primaryKey({ columns: [table.user_id, table.org_id, table.cabinet_id] })],
);

const qb = new QueryBuilder();

export const userView = pgView("user_view").as(
  qb
    .select({
      id: userTable.id,
      phone: userTable.phone,
      nickname: userTable.nickname,
      real_name: userTable.real_name,
      balance: userTable.balance,
      status: userTable.status,
      create_time: userTable.create_time,
      update_time: userTable.update_time,
    })
    .from(userTable)
    .where(eq(userTable.status, true)),
);
