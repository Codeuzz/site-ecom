import { integer, pgTable, timestamp, uuid } from "drizzle-orm/pg-core";
import { carts } from "./carts.ts";
import { products } from "./products.ts";

export const cartItems = pgTable("cart_items", {
  id: uuid("id").defaultRandom().primaryKey(),
  cartId: uuid("cart_id")
    .notNull()
    .references(() => carts.id, { onDelete: "cascade" }),
  productId: uuid("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),
  quantity: integer("quantity").notNull().default(1),
  created_at: timestamp("created_at").defaultNow(),
});
