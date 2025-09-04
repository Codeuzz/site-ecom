import { Request, Response } from "express";
import { APIResponse } from "../utils/response.js";
import logger from "../utils/logger.js";
import { categoriesModel } from "../models/categories.model.ts";
import { NewCategory } from "../entities/Categories.ts";

const categoriesController = {
  get: async (request: Request, response: Response) => {
    try {
      const { id } = request.params;

      logger.info("[GET] Get category by id");
      if (!id) {
        return APIResponse(response, 400, "category ID is required");
      }
      let category = await categoriesModel.get(id);
      APIResponse(response, category, "OK");
    } catch (error: any) {
      logger.error("Error getting category: " + error.message);
      APIResponse(response, null, "Error getting category", 500);
    }
  },
  getAll: async (request: Request, response: Response) => {
    try {
      logger.info("[GET] Get all categories");

      const categories = await categoriesModel.getAll();

      APIResponse(response, categories, "OK");
    } catch (error: any) {
      logger.error("Error getting categories: " + error.message);
      APIResponse(response, null, "Error getting categories", 500);
    }
  },
  create: async (request: Request, response: Response) => {
    try {
      logger.info("[POST] Attempting to create category");
      const category: NewCategory = request.body;

      let newcategory = await categoriesModel.create(category);

      logger.success("[POST] category created successfully!");
      APIResponse(response, newcategory, "OK", 201);
    } catch (error: any) {
      logger.error("Error creating category: " + error.message);
      APIResponse(response, null, "Error creating category", 500);
    }
  },
  delete: async (request: Request, response: Response) => {
    try {
      logger.info("[DELETE] Attempting to delete category");
      const { id } = request.params;
      if (!id) {
        return APIResponse(response, 400, "category ID is required");
      }
      let category = await categoriesModel.delete(id);

      logger.success("[DELETE] Deleted category successfully!");
      APIResponse(response, category, "OK", 200);
    } catch (error: any) {
      logger.error("Error deleting category: " + error.message);
      APIResponse(response, null, "Error deleting category", 500);
    }
  },
  update: async (request: Request, response: Response) => {
    try {
      logger.info("[PATCH] Attempting to update category");
      const { id } = request.params;
      const { name } = request.body;
      logger.debug(name);
      if (!id) {
        return APIResponse(response, 400, "category ID is required");
      }

      let category = await categoriesModel.update(id, name);

      logger.success("[PATCH] category updated successfully!");
      APIResponse(response, category, "OK", 200);
    } catch (error: any) {
      logger.error("Error updating category: " + error.message);
      APIResponse(response, null, "Error updating category", 500);
    }
  },
};

export default categoriesController;
