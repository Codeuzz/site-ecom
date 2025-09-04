import { Request, Response } from "express";
import { APIResponse } from "../utils/response.js";
import logger from "../utils/logger.js";
import { usersModel } from "../models/users.model.ts";
import { NewUser } from "../entities/User.ts";

const usersController = {
  get: async (request: Request, response: Response) => {
    try {
      const { id } = request.params;

      logger.info("[GET] Get user by id");
      if (!id) {
        return APIResponse(response, 400, "User ID is required");
      }
      let user = await usersModel.get(id);
      APIResponse(response, user, "OK");
    } catch (error: any) {
      logger.error("Error getting user: " + error.message);
      APIResponse(response, null, "Error getting user", 500);
    }
  },
  getByCredentials: async (request: Request, response: Response) => {
    try {
      const { email } = request.params;

      logger.info("[GET] Get user by credentials");
      if (!email) {
        return APIResponse(response, 400, "User EMAIL is required");
      }
      let user = await usersModel.findByCredentials(email);
      APIResponse(response, user, "OK");
    } catch (error: any) {
      logger.error("Error getting users: " + error.message);
      APIResponse(response, null, "Error getting users", 500);
    }
  },
  getAll: async (request: Request, response: Response) => {
    try {
      logger.info("[GET] Get all users");

      const users = await usersModel.getAll();

      APIResponse(response, users, "OK");
    } catch (error: any) {
      logger.error("Error getting users: " + error.message);
      APIResponse(response, null, "Error getting users", 500);
    }
  },
  create: async (request: Request, response: Response) => {
    try {
      logger.info("[POST] Attempting to create user");
      const user: NewUser = request.body;

      let newUser = await usersModel.create(user);

      logger.success("[POST] User created successfully!");
      APIResponse(response, newUser, "OK", 201);
    } catch (error: any) {
      logger.error("Error creating user: " + error.message);
      APIResponse(response, null, "Error creating user", 500);
    }
  },
  delete: async (request: Request, response: Response) => {
    try {
      logger.info("[DELETE] Attempting to delete user");
      const { id } = request.params;
      if (!id) {
        return APIResponse(response, 400, "User ID is required");
      }
      let user = await usersModel.delete(id);

      logger.success("[DELETE] Deleted user successfully!");
      APIResponse(response, user, "OK", 200);
    } catch (error: any) {
      logger.error("Error deleting user: " + error.message);
      APIResponse(response, null, "Error deleting user", 500);
    }
  },
  update: async (request: Request, response: Response) => {
    try {
      logger.info("[PATCH] Attempting to update user");
      const { id } = request.params;
      const data = request.body;
      if (!id) {
        return APIResponse(response, 400, "User ID is required");
      }

      let user = await usersModel.update(id, data);

      logger.success("[PATCH] User updated successfully!");
      APIResponse(response, user, "OK", 200);
    } catch (error: any) {
      logger.error("Error updating user: " + error.message);
      APIResponse(response, null, "Error updating user", 500);
    }
  },
};

export default usersController;
