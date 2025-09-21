import Router from "express";
import usersController from "../controllers/users.controller.ts";
import { isAuthenticated } from "../middlewares/isAuthenticated.ts";
import { isAdmin } from "../middlewares/isAdmin.ts";

const router = Router();

router.get("/", isAuthenticated, isAdmin, usersController.getAll);

router.get("/:id", isAuthenticated, isAdmin, usersController.get);

router.get(
  "/by-email/:email",
  isAuthenticated,
  isAdmin,
  usersController.getByCredentials
);

router.patch("/:id", isAuthenticated, isAdmin, usersController.update);

router.patch(
  "/password/:id",
  isAuthenticated,
  isAdmin,
  usersController.updatePassword
);

router.delete("/:id", isAuthenticated, isAdmin, usersController.delete);

export default router;
