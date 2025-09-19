import Router from "express";
import productImagesController from "../controllers/product_images.controller.ts";
import { isAuthenticated } from "../middlewares/isAuthenticated.ts";
import { isAdmin } from "../middlewares/isAdmin.ts";
const router = Router();

router.get("/", productImagesController.getAll);

router.get("/:id", productImagesController.get);

router.post("/", isAuthenticated, isAdmin, productImagesController.create);

router.patch("/:id", isAuthenticated, isAdmin, productImagesController.update);

router.delete("/:id", isAuthenticated, isAdmin, productImagesController.delete);

export default router;
