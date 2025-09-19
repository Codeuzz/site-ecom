import { NextFunction, Request, Response } from "express";
import { usersModel } from "../models/users.model.ts";
import { APIResponse } from "../utils/response.ts";

export const isAdmin = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  try {
    const userId = response.locals.user.id;

    const user = await usersModel.get(userId);

    if (user && user.isAdmin) {
      next();
    }
  } catch (err: any) {
    return APIResponse(response, null, "You must be an admin", 401);
  }
};
