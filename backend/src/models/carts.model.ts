import { database } from "../config/database.ts";
import logger from "../utils/logger.ts";
import { eq } from "drizzle-orm";
import { NewCart } from "../entities/Cart.ts";
import { carts } from "../schemas/carts.ts";

export const cartsModel = {
  getAll: () => {
    try {
      return database.select().from(carts);
    } catch (err: any) {
      logger.error(`Error getting carts: ${err.message}`);
      throw new Error("Could not fetch carts");
    }
  },
  get: async (id: string) => {
    try {
      return await database.query.carts.findFirst({
        where: eq(carts.id, id),
      });
    } catch (err: any) {
      logger.error(`Error getting cart: ${err.message}`);
      throw new Error("Could not fetch cart");
    }
  },

  create: (cart: NewCart) => {
    try {
      return database.insert(carts).values(cart).returning({
        id: carts.id,
      });
    } catch (err: any) {
      logger.error(`Error creating cart ${err.message}`);
      throw new Error("Could not create cart");
    }
  },

  delete: (id: string) => {
    try {
      return database.delete(carts).where(eq(carts.id, id)).returning({
        id: carts.id,
      });
    } catch (err: any) {
      logger.error(`Error deleting cart ${err.message}`);
      throw new Error("Could not delete cart");
    }
  },

  update: (id: string, userId?: string) => {
    try {
      return database
        .update(carts)
        .set({ userId })
        .where(eq(carts.id, id))
        .returning({ id: carts.id });
    } catch (err: any) {
      logger.error(`Error updating cart ${err.message}`);
      throw new Error("Could not update cart");
    }
  },
};
