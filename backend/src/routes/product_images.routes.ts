import Router from "express";
import productImagesController from "../controllers/product_images.controller.ts";

const router = Router();

router.get("/", productImagesController.getAll);

router.get("/:id", productImagesController.get);

router.post("/", productImagesController.create);

router.patch("/:id", productImagesController.update);

router.delete("/:id", productImagesController.delete);

export default router;
