import Router from "express";
import productsController from "../controllers/products.controller.ts";

const router = Router();

router.get("/", productsController.getAll);

router.get("/:id", productsController.get);

router.post("/", productsController.create);

router.patch("/:id", productsController.update);

router.delete("/:id", productsController.delete);

export default router;
