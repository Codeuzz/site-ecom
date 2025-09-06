import { Request, Response } from "express";
import { APIResponse } from "../utils/response.js";
import logger from "../utils/logger.js";
import { cartItemsModel } from "../models/cart_items.model.ts";
import { NewCartItem } from "../entities/Cart_item.ts";

const cartItemsController = {
  get: async (request: Request, response: Response) => {
    try {
      const { id } = request.params;

      logger.info("[GET] Get cartItem by id");
      if (!id) {
        return APIResponse(response, 400, "cartItem ID is required");
      }
      let cartItem = await cartItemsModel.get(id);
      APIResponse(response, cartItem, "OK");
    } catch (error: any) {
      logger.error("Error getting cartItem: " + error.message);
      APIResponse(response, null, "Error getting cartItem", 500);
    }
  },

  getAll: async (request: Request, response: Response) => {
    try {
      logger.info("[GET] Get all cartItems");

      const cartItems = await cartItemsModel.getAll();

      APIResponse(response, cartItems, "OK");
    } catch (error: any) {
      logger.error("Error getting cartItems: " + error.message);
      APIResponse(response, null, "Error getting cartItems", 500);
    }
  },
  create: async (request: Request, response: Response) => {
    try {
      logger.info("[POST] Attempting to create cartItem");
      const cartItem: NewCartItem = request.body;

      let newcartItem = await cartItemsModel.create(cartItem);

      logger.success("[POST] cartItem created successfully!");
      APIResponse(response, newcartItem, "OK", 201);
    } catch (error: any) {
      logger.error("Error creating cartItem: " + error.message);
      APIResponse(response, null, "Error creating cartItem", 500);
    }
  },
  delete: async (request: Request, response: Response) => {
    try {
      logger.info("[DELETE] Attempting to delete cartItem");
      const { id } = request.params;
      if (!id) {
        return APIResponse(response, 400, "cartItem ID is required");
      }
      let cartItem = await cartItemsModel.delete(id);

      logger.success(`[DELETE] Deleted cartItem successfully! ${id}`);
      APIResponse(response, cartItem, "OK", 200);
    } catch (error: any) {
      logger.error("Error deleting cartItem: " + error.message);
      APIResponse(response, null, "Error deleting cartItem", 500);
    }
  },
  update: async (request: Request, response: Response) => {
    try {
      logger.info("[PATCH] Attempting to update cartItem");
      const { id } = request.params;
      const data = request.body;
      if (!id) {
        return APIResponse(response, 400, "cartItem ID is required");
      }

      let cartItem = await cartItemsModel.update(id, data);

      logger.success("[PATCH] cartItem updated successfully!");
      APIResponse(response, cartItem, "OK", 200);
    } catch (error: any) {
      logger.error("Error updating cartItem: " + error.message);
      APIResponse(response, null, "Error updating cartItem", 500);
    }
  },
};

export default cartItemsController;
