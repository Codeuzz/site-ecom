import { database } from "../config/database.ts";
import logger from "../utils/logger.ts";
import { eq } from "drizzle-orm";
import { NewProduct } from "../entities/Product.ts";
import { products } from "../schemas/products.ts";

export const productsModel = {
  getAll: () => {
    try {
      return database.select().from(products);
    } catch (err: any) {
      logger.error(`Error getting products: ${err.message}`);
      throw new Error("Could not fetch products");
    }
  },
  getAllWithDetails: () => {
    try {
      return database.query.products.findMany({
        with: {
          category: true,
          productImage: true,
        },
      });
    } catch (err: any) {
      logger.error(`Error getting products: ${err.message}`);
      throw new Error("Could not fetch products");
    }
  },
  get: async (id: string) => {
    try {
      return await database.query.products.findFirst({
        where: eq(products.id, id),
        with: {
          category: true,
          productImage: true,
        },
      });
    } catch (err: any) {
      logger.error(`Error getting product: ${err.message}`);
      throw new Error("Could not fetch product");
    }
  },

  create: (product: NewProduct) => {
    try {
      return database.insert(products).values(product).returning({
        id: products.id,
      });
    } catch (err: any) {
      logger.error(`Error creating product ${err.message}`);
      throw new Error("Could not create product");
    }
  },

  delete: (id: string) => {
    try {
      return database.delete(products).where(eq(products.id, id)).returning({
        id: products.id,
      });
    } catch (err: any) {
      logger.error(`Error deleting product ${err.message}`);
      throw new Error("Could not delete product");
    }
  },

  update: (
    id: string,
    data: {
      name?: string;
      price?: number;
      categoryId?: string;
    }
  ) => {
    try {
      const fieldsToUpdate = Object.fromEntries(
        Object.entries(data).filter(([_, v]) => v !== undefined)
      );

      return database
        .update(products)
        .set(fieldsToUpdate)
        .where(eq(products.id, id))
        .returning({ id: products.id });
    } catch (err: any) {
      logger.error(`Error updating product ${err.message}`);
      throw new Error("Could not update product");
    }
  },
};
