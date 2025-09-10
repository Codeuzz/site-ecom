import { pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { products } from "./products.ts";

export const productImages = pgTable("products_images", {
  id: uuid("id").defaultRandom().primaryKey(),
  productId: uuid("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),
  url: text("url").notNull(),
  altText: text("alt_text"),
  created_at: timestamp("created_at").defaultNow(),
});
