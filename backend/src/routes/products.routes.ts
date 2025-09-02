import Router from "express";
import productsController from "../controllers/products.controller.ts";

const router = Router();

router.get("/", productsController.getAll);

router.get("/:id", productsController.get);

router.post("/", productsController.create);

router.put("/:id", (req, res) => {});

router.delete("/:id", (req, res) => {});

export default router;
