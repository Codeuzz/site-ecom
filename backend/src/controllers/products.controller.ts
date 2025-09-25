import { Request, Response } from "express";
import { APIResponse } from "../utils/response.js";
import logger from "../utils/logger.js";
import { productsModel } from "../models/products.model.ts";
import { NewProduct } from "../entities/Product.ts";

const productsController = {
  get: async (request: Request, response: Response) => {
    try {
      const { id } = request.params;

      logger.info("[GET] Get product by id");
      if (!id) {
        return APIResponse(response, 400, "product ID is required");
      }
      let product = await productsModel.get(id);
      APIResponse(response, product, "OK");
    } catch (error: any) {
      logger.error("Error getting product: " + error.message);
      APIResponse(response, null, "Error getting product", 500);
    }
  },

  getAll: async (request: Request, response: Response) => {
    try {
      logger.info("[GET] Get all products");

      const products = await productsModel.getAll();

      APIResponse(response, products, "OK");
    } catch (error: any) {
      logger.error("Error getting products: " + error.message);
      APIResponse(response, null, "Error getting products", 500);
    }
  },

  getAllWithDetails: async (request: Request, response: Response) => {
    try {
      logger.info("[GET] Get all products");

      const products = await productsModel.getAllWithDetails();

      APIResponse(response, products, "OK");
    } catch (error: any) {
      logger.error("Error getting products: " + error.message);
      APIResponse(response, null, "Error getting products", 500);
    }
  },
  create: async (request: Request, response: Response) => {
    try {
      logger.info("[POST] Attempting to create product");
      const product: NewProduct = request.body;

      let newproduct = await productsModel.create(product);

      logger.success("[POST] product created successfully!");
      APIResponse(response, newproduct, "OK", 201);
    } catch (error: any) {
      logger.error("Error creating product: " + error.message);
      APIResponse(response, null, "Error creating product", 500);
    }
  },
  delete: async (request: Request, response: Response) => {
    try {
      logger.info("[DELETE] Attempting to delete product");
      const { id } = request.params;
      if (!id) {
        return APIResponse(response, 400, "product ID is required");
      }
      let product = await productsModel.delete(id);

      logger.success(`[DELETE] Deleted product successfully! ${id}`);
      APIResponse(response, product, "OK", 200);
    } catch (error: any) {
      logger.error("Error deleting product: " + error.message);
      APIResponse(response, null, "Error deleting product", 500);
    }
  },
  update: async (request: Request, response: Response) => {
    try {
      logger.info("[PATCH] Attempting to update product");
      const { id } = request.params;
      const data = request.body;
      if (!id) {
        return APIResponse(response, 400, "product ID is required");
      }

      let product = await productsModel.update(id, data);

      logger.success("[PATCH] product updated successfully!");
      APIResponse(response, product, "OK", 200);
    } catch (error: any) {
      logger.error("Error updating product: " + error.message);
      APIResponse(response, null, "Error updating product", 500);
    }
  },
};

export default productsController;
