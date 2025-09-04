import Router from "express";
import categoriesController from "../controllers/categories.controller.ts";

const router = Router();

router.get("/", categoriesController.getAll);

router.get("/:id", categoriesController.get);

router.post("/", categoriesController.create);

router.patch("/:id", categoriesController.update);

router.delete("/:id", categoriesController.delete);

export default router;
