import { relations } from "drizzle-orm";
import { products } from "./products.ts";
import { categories } from "./categories.ts";
import { orders } from "./orders.ts";
import { orderItems } from "./order_items.ts";

export const productRelations = relations(products, ({ one }) => ({
  category: one(categories, {
    fields: [products.categoryId],
    references: [categories.id],
  }),
}));

export const categoryRelations = relations(categories, ({ many }) => ({
  products: many(products),
}));

export const orderItemRelations = relations(orderItems, ({ one }) => ({
  orderId: one(orders, {
    fields: [orderItems.orderId],
    references: [orders.id],
  }),
  productId: one(products, {
    fields: [orderItems.productId],
    references: [products.id],
  }),
}));

export const orderRelations = relations(orders, ({ one, many }) => ({}));
