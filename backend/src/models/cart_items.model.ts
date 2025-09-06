import { database } from "../config/database.ts";
import logger from "../utils/logger.ts";
import { eq } from "drizzle-orm";
import { NewCartItem } from "../entities/Cart_item.ts";
import { cartItems } from "../schemas/cart_items.ts";

export const cartItemsModel = {
  getAll: () => {
    try {
      return database.select().from(cartItems);
    } catch (err: any) {
      logger.error(`Error getting cartItems: ${err.message}`);
      throw new Error("Could not fetch cartItems");
    }
  },
  get: async (id: string) => {
    try {
      return await database.query.cartItems.findFirst({
        where: eq(cartItems.id, id),
      });
    } catch (err: any) {
      logger.error(`Error getting cartItem: ${err.message}`);
      throw new Error("Could not fetch cartItem");
    }
  },

  create: (cartItem: NewCartItem) => {
    try {
      return database.insert(cartItems).values(cartItem).returning({
        id: cartItems.id,
      });
    } catch (err: any) {
      logger.error(`Error creating cartItem ${err.message}`);
      throw new Error("Could not create cartItem");
    }
  },

  delete: (id: string) => {
    try {
      return database.delete(cartItems).where(eq(cartItems.id, id)).returning({
        id: cartItems.id,
      });
    } catch (err: any) {
      logger.error(`Error deleting cartItem ${err.message}`);
      throw new Error("Could not delete cartItem");
    }
  },

  update: (
    id: string,
    data: {
      quantity?: number;
      productId?: string;
      cartId?: string;
    }
  ) => {
    try {
      cartItems;
      const fieldsToUpdate = Object.fromEntries(
        Object.entries(data).filter(([_, v]) => v !== undefined)
      );

      return database
        .update(cartItems)
        .set(fieldsToUpdate)
        .where(eq(cartItems.id, id))
        .returning({ id: cartItems.id });
    } catch (err: any) {
      logger.error(`Error updating cartItem ${err.message}`);
      throw new Error("Could not update cartItem");
    }
  },
};
