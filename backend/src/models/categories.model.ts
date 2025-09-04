import { database } from "../config/database.ts";
import logger from "../utils/logger.ts";
import { categories } from "../schemas/categories.ts";
import { eq } from "drizzle-orm";
import { NewCategory } from "../entities/Categories.ts";

export const categoriesModel = {
  getAll: () => {
    try {
      return database
        .select({
          id: categories.id,
          name: categories.name,
        })
        .from(categories);
    } catch (err: any) {
      logger.error(`Error getting categories: ${err.message}`);
      throw new Error("Could not fetch categories");
    }
  },
  get: async (id: string) => {
    try {
      return await database.query.categories.findFirst({
        where: eq(categories.id, id),
        columns: {
          id: true,
          name: true,
        },
      });
    } catch (err: any) {
      logger.error(`Error getting category: ${err.message}`);
      throw new Error("Could not fetch category");
    }
  },

  create: (category: NewCategory) => {
    try {
      return database.insert(categories).values(category).returning({
        id: categories.id,
        name: categories.name,
      });
    } catch (err: any) {
      logger.error(`Error creating category ${err.message}`);
      throw new Error("Could not create category");
    }
  },

  delete: (id: string) => {
    try {
      return database
        .delete(categories)
        .where(eq(categories.id, id))
        .returning({
          id: categories.id,
          name: categories.name,
        });
    } catch (err: any) {
      logger.error(`Error deleting category ${err.message}`);
      throw new Error("Could not delete category");
    }
  },

  update: async (id: string, name: string) => {
    try {
      if (!name) {
        return;
      }

      return await database
        .update(categories)
        .set({ name })
        .where(eq(categories.id, id))
        .returning({ id: categories.id });
    } catch (err: any) {
      logger.error(`Error updating category ${err.message}`);
      throw new Error("Could not update category");
    }
  },
};
