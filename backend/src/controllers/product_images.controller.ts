import { Request, Response } from "express";
import { APIResponse } from "../utils/response.js";
import logger from "../utils/logger.js";
import { productImagesModel } from "../models/product_images.model.ts";
import { NewProductImage } from "../entities/Product_image.ts";

const productImagesController = {
  get: async (request: Request, response: Response) => {
    try {
      const { id } = request.params;

      logger.info("[GET] Get productImage by id");
      if (!id) {
        return APIResponse(response, 400, "productImage ID is required");
      }
      let productImage = await productImagesModel.get(id);
      APIResponse(response, productImage, "OK");
    } catch (error: any) {
      logger.error("Error getting productImage: " + error.message);
      APIResponse(response, null, "Error getting productImage", 500);
    }
  },

  getAll: async (request: Request, response: Response) => {
    try {
      logger.info("[GET] Get all productImages");

      const productImages = await productImagesModel.getAll();

      APIResponse(response, productImages, "OK");
    } catch (error: any) {
      logger.error("Error getting productImages: " + error.message);
      APIResponse(response, null, "Error getting productImages", 500);
    }
  },
  create: async (request: Request, response: Response) => {
    try {
      logger.info("[POST] Attempting to create productImage");
      const productImage: NewProductImage = request.body;

      let newproductImage = await productImagesModel.create(productImage);

      logger.success("[POST] productImage created successfully!");
      APIResponse(response, newproductImage, "OK", 201);
    } catch (error: any) {
      logger.error("Error creating productImage: " + error.message);
      APIResponse(response, null, "Error creating productImage", 500);
    }
  },
  delete: async (request: Request, response: Response) => {
    try {
      logger.info("[DELETE] Attempting to delete productImage");
      const { id } = request.params;
      if (!id) {
        return APIResponse(response, 400, "productImage ID is required");
      }
      let productImage = await productImagesModel.delete(id);

      logger.success(`[DELETE] Deleted productImage successfully! ${id}`);
      APIResponse(response, productImage, "OK", 200);
    } catch (error: any) {
      logger.error("Error deleting productImage: " + error.message);
      APIResponse(response, null, "Error deleting productImage", 500);
    }
  },
  update: async (request: Request, response: Response) => {
    try {
      logger.info("[PATCH] Attempting to update productImage");
      const { id } = request.params;
      const data = request.body;
      if (!id) {
        return APIResponse(response, 400, "productImage ID is required");
      }

      let productImage = await productImagesModel.update(id, data);

      logger.success("[PATCH] productImage updated successfully!");
      APIResponse(response, productImage, "OK", 200);
    } catch (error: any) {
      logger.error("Error updating productImage: " + error.message);
      APIResponse(response, null, "Error updating productImage", 500);
    }
  },
};

export default productImagesController;
