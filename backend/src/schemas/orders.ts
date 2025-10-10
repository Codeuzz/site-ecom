import {
  numeric,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const orderStatusEnum = pgEnum("order_status", [
  "pending",
  "paid",
  "shipped",
  "completed",
  "cancelled",
]);

export const orders = pgTable("orders", {
  id: uuid("id").defaultRandom().primaryKey(),
  orderNumber: serial("order_number").unique(),
  guestKey: uuid("guest_key").defaultRandom(),
  total: numeric("total").notNull(),
  status: orderStatusEnum("status").notNull().default("pending"),
  shippingAddress: text("shipping_address").notNull(),
  email: text("email").notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
  created_at: timestamp("created_at").defaultNow(),
});
