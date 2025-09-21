import { Request, Response } from "express";
import { APIResponse } from "../utils/response.js";
import logger from "../utils/logger.js";
import { usersModel } from "../models/users.model.ts";
import { hashPassword } from "../utils/password.ts";
import { userRegisterValidation } from "../validations/users.validations.ts";
import z from "zod";
import { passwordUpdateValidation } from "../validations/password.validations.ts";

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

      if (data.email) {
        const emailAlreadyExists = await usersModel.findByCredentials(
          data.email
        );
        if (emailAlreadyExists && emailAlreadyExists.id !== id) {
          return APIResponse(
            response,
            null,
            "This email is already taken",
            400
          );
        }
      }

      let user = await usersModel.update(id, data);

      logger.success("[PATCH] User updated successfully!");
      APIResponse(response, user, "OK", 200);
    } catch (error: any) {
      logger.error("Error updating user: " + error.message);
      APIResponse(response, null, "Error updating user", 500);
    }
  },

  updatePassword: async (request: Request, response: Response) => {
    logger.info("[PATCH] Attempting to update password");

    const { id } = request.params;

    try {
      if (!id) return APIResponse(response, null, "User id is required", 400);
      const { password } = passwordUpdateValidation.parse(request.body);

      const hash = await hashPassword(password);
      if (!hash) {
        return APIResponse(
          response,
          null,
          "There was a problem hashing the password",
          500
        );
      }
      const user = await usersModel.update(id, {
        password: hash,
      });
      if (!user)
        return APIResponse(response, null, "Internal server error", 500);

      logger.success("Password was successfully updated!");
      APIResponse(response, user, "Password was updated", 200);
    } catch (err: any) {
      logger.error(`Error updating password: ${err.message}`);
      if (err instanceof z.ZodError) {
        return APIResponse(response, err, "Invalid form", 400);
      }
      APIResponse(response, null, "Server error", 500);
    }
  },
};

export default usersController;
