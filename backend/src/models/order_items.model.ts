import { database } from "../config/database.ts";
import logger from "../utils/logger.ts";
import { eq } from "drizzle-orm";
import { orderItems } from "../schemas/order_items.ts";
import { NewOrderItem } from "../entities/Order_item.ts";

export const orderItemsModel = {
  getAll: () => {
    try {
      return database.select().from(orderItems);
    } catch (err: any) {
      logger.error(`Error getting orderItems: ${err.message}`);
      throw new Error("Could not fetch orderItems");
    }
  },
  get: async (id: string) => {
    try {
      return await database.query.orderItems.findFirst({
        where: eq(orderItems.id, id),
      });
    } catch (err: any) {
      logger.error(`Error getting orderItem: ${err.message}`);
      throw new Error("Could not fetch orderItem");
    }
  },

  create: (orderItem: NewOrderItem) => {
    try {
      return database.insert(orderItems).values(orderItem).returning({
        id: orderItems.id,
      });
    } catch (err: any) {
      logger.error(`Error creating orderItem ${err.message}`);
      throw new Error("Could not create orderItem");
    }
  },

  delete: (id: string) => {
    try {
      return database
        .delete(orderItems)
        .where(eq(orderItems.id, id))
        .returning({
          id: orderItems.id,
        });
    } catch (err: any) {
      logger.error(`Error deleting orderItem ${err.message}`);
      throw new Error("Could not delete orderItem");
    }
  },

  update: (
    id: string,
    data: {
      quantity?: number;
      productId?: string;
      price?: number;
    }
  ) => {
    try {
      orderItems;
      const fieldsToUpdate = Object.fromEntries(
        Object.entries(data).filter(([_, v]) => v !== undefined)
      );

      return database
        .update(orderItems)
        .set(fieldsToUpdate)
        .where(eq(orderItems.id, id))
        .returning({ id: orderItems.id });
    } catch (err: any) {
      logger.error(`Error updating orderItem ${err.message}`);
      throw new Error("Could not update orderItem");
    }
  },
};
