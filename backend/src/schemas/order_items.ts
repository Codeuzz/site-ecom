import {
  integer,
  numeric,
  pgTable,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { products } from "./products.ts";
import { orders } from "./orders.ts";

export const orderItems = pgTable("order_items", {
  id: uuid("id").defaultRandom().primaryKey(),
  orderId: uuid("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  productId: uuid("product_id").references(() => products.id, {
    onDelete: "set null",
  }),
  name: varchar("name", { length: 100 }),
  quantity: integer("quantity").notNull().default(1),
  price: numeric("price").notNull(),
  imageUrl: varchar("image_url", { length: 255 }),
  created_at: timestamp("created_at").defaultNow(),
});
