import Router from "express";
import categoriesController from "../controllers/categories.controller.ts";
import { isAdmin } from "../middlewares/isAdmin.ts";
import { isAuthenticated } from "../middlewares/isAuthenticated.ts";

const router = Router();

router.get("/", categoriesController.getAll);

router.get("/:id", categoriesController.get);

router.post("/", isAuthenticated, isAdmin, categoriesController.create);

router.patch("/:id", isAuthenticated, isAdmin, categoriesController.update);

router.delete("/:id", isAuthenticated, isAdmin, categoriesController.delete);

export default router;
