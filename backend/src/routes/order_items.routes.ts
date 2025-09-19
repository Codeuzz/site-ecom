import Router from "express";
import orderItemsController from "../controllers/order_items.controller.ts";
import { isAdmin } from "../middlewares/isAdmin.ts";
import { isAuthenticated } from "../middlewares/isAuthenticated.ts";

const router = Router();

router.get("/", isAuthenticated, isAdmin, orderItemsController.getAll);

router.get("/:id", isAuthenticated, isAdmin, orderItemsController.get);

router.post("/", isAuthenticated, isAdmin, orderItemsController.create);

router.patch("/:id", isAuthenticated, isAdmin, orderItemsController.update);

router.delete("/:id", isAuthenticated, isAdmin, orderItemsController.delete);

export default router;
