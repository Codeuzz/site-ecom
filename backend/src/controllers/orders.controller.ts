import { Request, Response } from "express";
import { APIResponse } from "../utils/response.js";
import logger from "../utils/logger.js";
import { ordersModel } from "../models/orders.model.ts";
import { NewOrder } from "../entities/Order.ts";

const ordersController = {
  get: async (request: Request, response: Response) => {
    try {
      const { id } = request.params;

      logger.info("[GET] Get order by id");
      if (!id) {
        return APIResponse(response, 400, "order ID is required");
      }
      let order = await ordersModel.get(id);
      APIResponse(response, order, "OK");
    } catch (error: any) {
      logger.error("Error getting order: " + error.message);
      APIResponse(response, null, "Error getting order", 500);
    }
  },

  getAll: async (request: Request, response: Response) => {
    try {
      logger.info("[GET] Get all orders");

      const orders = await ordersModel.getAll();

      APIResponse(response, orders, "OK");
    } catch (error: any) {
      logger.error("Error getting orders: " + error.message);
      APIResponse(response, null, "Error getting orders", 500);
    }
  },
  create: async (request: Request, response: Response) => {
    try {
      logger.info("[POST] Attempting to create order");
      const order: NewOrder = request.body;

      let neworder = await ordersModel.create(order);

      logger.success("[POST] order created successfully!");
      APIResponse(response, neworder, "OK", 201);
    } catch (error: any) {
      logger.error("Error creating order: " + error.message);
      APIResponse(response, null, "Error creating order", 500);
    }
  },
  delete: async (request: Request, response: Response) => {
    try {
      logger.info("[DELETE] Attempting to delete order");
      const { id } = request.params;
      if (!id) {
        return APIResponse(response, 400, "order ID is required");
      }
      let order = await ordersModel.delete(id);

      logger.success(`[DELETE] Deleted order successfully! ${id}`);
      APIResponse(response, order, "OK", 200);
    } catch (error: any) {
      logger.error("Error deleting order: " + error.message);
      APIResponse(response, null, "Error deleting order", 500);
    }
  },
  update: async (request: Request, response: Response) => {
    try {
      logger.info("[PATCH] Attempting to update order");
      const { id } = request.params;
      const { guestKey } = request.body;
      if (!id) {
        return APIResponse(response, 400, "order ID is required");
      }

      let order = await ordersModel.update(id, guestKey);

      logger.success("[PATCH] order updated successfully!");
      APIResponse(response, order, "OK", 200);
    } catch (error: any) {
      logger.error("Error updating order: " + error.message);
      APIResponse(response, null, "Error updating order", 500);
    }
  },

  getByGuestKey: async (request: Request, response: Response) => {
    try {
      const { guestKey } = request.params;

      logger.info("[GET] Get order by guestKey");
      if (!guestKey) {
        return APIResponse(response, 400, "order guestKey is required");
      }
      let order = await ordersModel.getByGuestKey(guestKey);
      APIResponse(response, order, "OK");
    } catch (error: any) {
      logger.error("Error getting order: " + error.message);
      APIResponse(response, null, "Error getting order", 500);
    }
  },
};

export default ordersController;
