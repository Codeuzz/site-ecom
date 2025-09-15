import { relations } from "drizzle-orm";
import { products } from "./products.ts";
import { categories } from "./categories.ts";
import { orders } from "./orders.ts";
import { orderItems } from "./order_items.ts";
// import { cartItems } from "./cart_items.ts";
import { productImages } from "./product_images.ts";
// import { carts } from "./carts.ts";

export const productImageRelations = relations(productImages, ({ one }) => ({
  product: one(products, {
    fields: [productImages.productId],
    references: [products.id],
  }),
}));

export const productRelations = relations(products, ({ one, many }) => ({
  category: one(categories, {
    fields: [products.categoryId],
    references: [categories.id],
  }),
  productImage: many(productImages),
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

export const orderRelations = relations(orders, ({ one, many }) => ({
  // userId: one(users, {
  //   fields: [orders.userId],
  //   references: [users.id],
  // }),
  orderItems: many(orderItems),
}));

// export const cartItemRelations = relations(cartItems, ({ one }) => ({
//   cart: one(carts, {
//     fields: [cartItems.cartId],
//     references: [carts.id],
//   }),
//   productId: one(products, {
//     fields: [cartItems.productId],
//     references: [products.id],
//   }),
// }));

// export const cartRelations = relations(carts, ({ one, many }) => ({
//   userId: one(users, {
//     fields: [carts.userId],
//     references: [users.id],
//   }),
//   cartItems: many(cartItems),
// }));
