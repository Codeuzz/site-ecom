import { database } from "../config/database.ts";
import logger from "../utils/logger.ts";
import { eq } from "drizzle-orm";
import { productImages } from "../schemas/product_images.ts";
import { NewProductImage } from "../entities/Product_image.ts";

export const productImagesModel = {
  getAll: () => {
    try {
      return database.select().from(productImages);
    } catch (err: any) {
      logger.error(`Error getting productImages: ${err.message}`);
      throw new Error("Could not fetch productImages");
    }
  },
  get: async (id: string) => {
    try {
      return await database.query.productImages.findFirst({
        where: eq(productImages.id, id),
      });
    } catch (err: any) {
      logger.error(`Error getting productImage: ${err.message}`);
      throw new Error("Could not fetch productImage");
    }
  },

  create: (productImage: NewProductImage) => {
    try {
      return database.insert(productImages).values(productImage).returning({
        id: productImages.id,
      });
    } catch (err: any) {
      logger.error(`Error creating productImage ${err.message}`);
      throw new Error("Could not create productImage");
    }
  },

  delete: (id: string) => {
    try {
      return database
        .delete(productImages)
        .where(eq(productImages.id, id))
        .returning({
          id: productImages.id,
        });
    } catch (err: any) {
      logger.error(`Error deleting productImage ${err.message}`);
      throw new Error("Could not delete productImage");
    }
  },

  update: (
    id: string,
    data: {
      altText?: string;
      productId?: string;
      url?: string;
    }
  ) => {
    try {
      productImages;
      const fieldsToUpdate = Object.fromEntries(
        Object.entries(data).filter(([_, v]) => v !== undefined)
      );

      return database
        .update(productImages)
        .set(fieldsToUpdate)
        .where(eq(productImages.id, id))
        .returning({ id: productImages.id });
    } catch (err: any) {
      logger.error(`Error updating productImage ${err.message}`);
      throw new Error("Could not update productImage");
    }
  },
};
