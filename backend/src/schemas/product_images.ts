import { pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { products } from "./products.ts";

export const productsImages = pgTable("products_images", {
  id: uuid("id").defaultRandom().primaryKey(),
  productId: uuid("product_id")
    .notNull()
    .references(() => products.id),
  url: text("url").notNull(),
  alt_text: text("alt_text"),
  created_at: timestamp("created_at").defaultNow(),
});
