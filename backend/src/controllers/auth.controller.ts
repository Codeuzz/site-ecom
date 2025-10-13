import { Request, Response } from "express";
import { env } from "../config/env.ts";
import jwt from "jsonwebtoken";

import { APIResponse } from "../utils/response.ts";
import logger from "../utils/logger.ts";
import { usersModel } from "../models/users.model.ts";
import { hashPassword, verifyPassword } from "../utils/password.ts";

import { userRegisterValidation } from "../validations/users.validations.ts";
import { z } from "zod";

const { JWT_SECRET, NODE_ENV } = env;

const authController = {
  login: async (request: Request, response: Response) => {
    try {
      const { email, password } = request.body;
      const user = await usersModel.findByCredentials(email);
      if (!user) {
        return APIResponse(response, null, "Password or email incorrect", 401);
      }

      const validPassword = await verifyPassword(user.password, password);
      if (!validPassword)
        return APIResponse(response, null, "Password or email incorrect", 401);

      // generate jwt
      const accessToken = jwt.sign({ id: user.id }, JWT_SECRET, {
        expiresIn: "3h",
      });

      response.cookie("accessToken", accessToken, {
        httpOnly: true,
        sameSite: NODE_ENV === "production" ? "none" : "lax", // protection CSRF
        secure: NODE_ENV === "production", // in prod only send cookie in https
        path: "/",
      });
      logger.success("Successfully logged in!");
      APIResponse(response, null, "You are now logged in", 200);
    } catch (err: any) {
      logger.error(`Error logging in: ${err.message}`);
      APIResponse(response, null, "Server error", 500);
    }
  },
  register: async (request: Request, response: Response) => {
    logger.info("[POST] Attempting to register user");

    try {
      const { firstname, lastname, email, password } =
        userRegisterValidation.parse(request.body);

      const emailAlreadyExists = await usersModel.findByCredentials(email);
      if (emailAlreadyExists) {
        return APIResponse(response, null, "This email is already taken", 400);
      }

      const hash = await hashPassword(password);
      if (!hash) {
        return APIResponse(
          response,
          null,
          "There was a problem hashing the password",
          500
        );
      }
      const [newUser] = await usersModel.create({
        firstname,
        lastname,
        email,
        password: hash,
      });
      if (!newUser)
        return APIResponse(response, null, "Un problème est survenu", 500);

      logger.success("User was registered");
      APIResponse(response, newUser.id, "You are now registered", 200);
    } catch (err: any) {
      logger.error(`Error signing up the user: ${err.message}`);
      if (err instanceof z.ZodError) {
        return APIResponse(response, err, "Invalid form", 400);
      }
      APIResponse(response, null, "Server error", 500);
    }
  },
  logout: async (request: Request, response: Response) => {
    response.clearCookie("accessToken", {
      httpOnly: true,
      sameSite: NODE_ENV === "production" ? "none" : "lax",
      secure: NODE_ENV === "production",
      path: "/",
    });
    logger.success("Successfully logged out!");
    APIResponse(response, null, "You are now logged out", 200);
  },

  checkAuth: async (request: Request, response: Response) => {
    try {
      response.json({ user: response.locals.user });
    } catch (err: any) {
      APIResponse(response, null, "User is not signed in", 401);
    }
  },
};

export default authController;
