import { Request, Response } from "express";
import { APIResponse } from "../utils/response.js";
import logger from "../utils/logger.js";
import { cartsModel } from "../models/carts.model.ts";
import { NewCart } from "../entities/Cart.ts";

const cartsController = {
  get: async (request: Request, response: Response) => {
    try {
      const { id } = request.params;

      logger.info("[GET] Get cart by id");
      if (!id) {
        return APIResponse(response, 400, "cart ID is required");
      }
      let cart = await cartsModel.get(id);
      APIResponse(response, cart, "OK");
    } catch (error: any) {
      logger.error("Error getting cart: " + error.message);
      APIResponse(response, null, "Error getting cart", 500);
    }
  },

  getAll: async (request: Request, response: Response) => {
    try {
      logger.info("[GET] Get all carts");

      const carts = await cartsModel.getAll();

      APIResponse(response, carts, "OK");
    } catch (error: any) {
      logger.error("Error getting carts: " + error.message);
      APIResponse(response, null, "Error getting carts", 500);
    }
  },
  create: async (request: Request, response: Response) => {
    try {
      logger.info("[POST] Attempting to create cart");
      const cart: NewCart = request.body;

      let newcart = await cartsModel.create(cart);

      logger.success("[POST] cart created successfully!");
      APIResponse(response, newcart, "OK", 201);
    } catch (error: any) {
      logger.error("Error creating cart: " + error.message);
      APIResponse(response, null, "Error creating cart", 500);
    }
  },
  delete: async (request: Request, response: Response) => {
    try {
      logger.info("[DELETE] Attempting to delete cart");
      const { id } = request.params;
      if (!id) {
        return APIResponse(response, 400, "cart ID is required");
      }
      let cart = await cartsModel.delete(id);

      logger.success(`[DELETE] Deleted cart successfully! ${id}`);
      APIResponse(response, cart, "OK", 200);
    } catch (error: any) {
      logger.error("Error deleting cart: " + error.message);
      APIResponse(response, null, "Error deleting cart", 500);
    }
  },
  update: async (request: Request, response: Response) => {
    try {
      logger.info("[PATCH] Attempting to update cart");
      const { id } = request.params;
      const { userId } = request.body;
      if (!id) {
        return APIResponse(response, 400, "cart ID is required");
      }

      let cart = await cartsModel.update(id, userId);

      logger.success("[PATCH] cart updated successfully!");
      APIResponse(response, cart, "OK", 200);
    } catch (error: any) {
      logger.error("Error updating cart: " + error.message);
      APIResponse(response, null, "Error updating cart", 500);
    }
  },
};

export default cartsController;
