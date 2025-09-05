import Router from "express";
import orderItemsController from "../controllers/order_items.controller.ts";

const router = Router();

router.get("/", orderItemsController.getAll);

router.get("/:id", orderItemsController.get);

router.post("/", orderItemsController.create);

router.patch("/:id", orderItemsController.update);

router.delete("/:id", orderItemsController.delete);

export default router;
