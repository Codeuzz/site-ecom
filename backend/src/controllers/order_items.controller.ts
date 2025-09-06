import { Request, Response } from "express";
import { APIResponse } from "../utils/response.js";
import logger from "../utils/logger.js";
import { orderItems } from "../schemas/order_items.ts";
import { NewOrderItem } from "../entities/Order_item.ts";
import { orderItemsModel } from "../models/order_items.model.ts";

const orderItemsController = {
  get: async (request: Request, response: Response) => {
    try {
      const { id } = request.params;

      logger.info("[GET] Get orderItem by id");
      if (!id) {
        return APIResponse(response, 400, "orderItem ID is required");
      }
      let orderItem = await orderItemsModel.get(id);
      APIResponse(response, orderItem, "OK");
    } catch (error: any) {
      logger.error("Error getting orderItem: " + error.message);
      APIResponse(response, null, "Error getting orderItem", 500);
    }
  },

  getAll: async (request: Request, response: Response) => {
    try {
      logger.info("[GET] Get all orderItems");

      const orderItems = await orderItemsModel.getAll();

      APIResponse(response, orderItems, "OK");
    } catch (error: any) {
      logger.error("Error getting orderItems: " + error.message);
      APIResponse(response, null, "Error getting orderItems", 500);
    }
  },
  create: async (request: Request, response: Response) => {
    try {
      logger.info("[POST] Attempting to create orderItem");
      const orderItem: NewOrderItem = request.body;

      let neworderItem = await orderItemsModel.create(orderItem);

      logger.success("[POST] orderItem created successfully!");
      APIResponse(response, neworderItem, "OK", 201);
    } catch (error: any) {
      logger.error("Error creating orderItem: " + error.message);
      APIResponse(response, null, "Error creating orderItem", 500);
    }
  },
  delete: async (request: Request, response: Response) => {
    try {
      logger.info("[DELETE] Attempting to delete orderItem");
      const { id } = request.params;
      if (!id) {
        return APIResponse(response, 400, "orderItem ID is required");
      }
      let orderItem = await orderItemsModel.delete(id);

      logger.success(`[DELETE] Deleted orderItem successfully! ${id}`);
      APIResponse(response, orderItem, "OK", 200);
    } catch (error: any) {
      logger.error("Error deleting orderItem: " + error.message);
      APIResponse(response, null, "Error deleting orderItem", 500);
    }
  },
  update: async (request: Request, response: Response) => {
    try {
      logger.info("[PATCH] Attempting to update orderItem");
      const { id } = request.params;
      const data = request.body;
      if (!id) {
        return APIResponse(response, 400, "orderItem ID is required");
      }

      let orderItem = await orderItemsModel.update(id, data);

      logger.success("[PATCH] orderItem updated successfully!");
      APIResponse(response, orderItem, "OK", 200);
    } catch (error: any) {
      logger.error("Error updating orderItem: " + error.message);
      APIResponse(response, null, "Error updating orderItem", 500);
    }
  },
};

export default orderItemsController;
