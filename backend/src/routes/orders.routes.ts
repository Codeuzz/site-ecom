import Router from "express";
import ordersController from "../controllers/orders.controller.ts";

const router = Router();

router.get("/", ordersController.getAll);

router.get("/:id", ordersController.get);

router.post("/", ordersController.create);

router.patch("/:id", ordersController.update);

router.delete("/:id", ordersController.delete);

export default router;
