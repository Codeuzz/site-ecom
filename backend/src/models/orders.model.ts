import { database } from "../config/database.ts";
import logger from "../utils/logger.ts";
import { eq } from "drizzle-orm";
import { orders } from "../schemas/orders.ts";
import { NewOrder } from "../entities/Order.ts";

export const ordersModel = {
  getAll: () => {
    try {
      return database.select().from(orders);
    } catch (err: any) {
      logger.error(`Error getting orders: ${err.message}`);
      throw new Error("Could not fetch orders");
    }
  },
  get: async (id: string) => {
    try {
      return await database.query.orders.findFirst({
        where: eq(orders.id, id),
        with: { orderItems: true },
      });
    } catch (err: any) {
      logger.error(`Error getting order: ${err.message}`);
      throw new Error("Could not fetch order");
    }
  },

  getByGuestKey: async (guestKey: string) => {
    try {
      return await database.query.orders.findFirst({
        where: eq(orders.guestKey, guestKey),
        with: { orderItems: true },
      });
    } catch (err: any) {
      logger.error(`Error getting order: ${err.message}`);
      throw new Error("Could not fetch order");
    }
  },

  create: (order: NewOrder) => {
    try {
      return database.insert(orders).values(order).returning({
        id: orders.id,
        guestKey: orders.guestKey,
      });
    } catch (err: any) {
      logger.error(`Error creating order ${err.message}`);
      throw new Error("Could not create order");
    }
  },

  delete: (id: string) => {
    try {
      return database.delete(orders).where(eq(orders.id, id)).returning({
        id: orders.id,
      });
    } catch (err: any) {
      logger.error(`Error deleting order ${err.message}`);
      throw new Error("Could not delete order");
    }
  },

  update: (id: string, guestKey?: string) => {
    try {
      return database
        .update(orders)
        .set({ guestKey })
        .where(eq(orders.id, id))
        .returning({ id: orders.id });
    } catch (err: any) {
      logger.error(`Error updating order ${err.message}`);
      throw new Error("Could not update order");
    }
  },
};
