import Router from "express";
import ordersController from "../controllers/orders.controller.ts";
import { isAuthenticated } from "../middlewares/isAuthenticated.ts";
import { isAdmin } from "../middlewares/isAdmin.ts";

const router = Router();

router.get("/", isAuthenticated, isAdmin, ordersController.getAll);

router.get("/:id", isAuthenticated, isAdmin, ordersController.get);

router.get("/view/:guestKey", ordersController.getByGuestKey);

router.post("/", isAuthenticated, isAdmin, ordersController.create);

router.patch("/:id", isAuthenticated, isAdmin, ordersController.update);

router.delete("/:id", isAuthenticated, isAdmin, ordersController.delete);

export default router;
