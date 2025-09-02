import { Request, Response } from "express";
import { APIResponse } from "../utils/response.js";
import logger from "../utils/logger.js";
import { database } from "../config/database.ts";
import { users } from "../schemas/users.ts";

const productsController = {
  get: (request: Request, response: Response) => {
    try {
      const { id } = request.params;
      logger.info("[GET] Get product");
      const product = { id: id, content: "légume" };
      APIResponse(response, product, "OK");
    } catch (error: any) {
      logger.error("Error getting product: " + error.message);
      APIResponse(response, null, "Error getting product", 500);
    }
  },
  create: async (request: Request, response: Response) => {
    try {
      APIResponse(response, null, "OK", 201);
    } catch (error: any) {
      logger.error("Error creating product: " + error.message);
      APIResponse(response, null, "Error creating product", 500);
    }
  },
  delete: (request: Request, response: Response) => {
    try {
      const { id } = request.params;
      logger.info("[DELETE] Delete product");
      APIResponse(response, null, "OK", 201);
    } catch (error: any) {
      logger.error("Error deleting product: " + error.message);
      APIResponse(response, null, "Error deleting product", 500);
    }
  },
  update: (request: Request, response: Response) => {
    try {
      const { id } = request.params;
      logger.info("[UPDATE] Update product");
      APIResponse(response, null, "OK", 201);
    } catch (error: any) {
      logger.error("Error updating product: " + error.message);
      APIResponse(response, null, "Error updating product", 500);
    }
  },
  getAll: async (request: Request, response: Response) => {
    try {
      logger.info("[GET] Get all products");

      const products = [
        {
          id: "uu5",
          content: "papier",
        },
        {
          id: "uu6",
          content: "crayon",
        },
      ];
      APIResponse(response, products, "OK");
    } catch (error: any) {
      logger.error("Error getting products: " + error.message);
      APIResponse(response, null, "Error getting products", 500);
    }
  },
};

export default productsController;
