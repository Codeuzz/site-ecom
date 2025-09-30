import Router from "express";
import productsController from "../controllers/products.controller.ts";
import { isAuthenticated } from "../middlewares/isAuthenticated.ts";
import { isAdmin } from "../middlewares/isAdmin.ts";

const router = Router();

router.get("/", productsController.getAll);

router.get("/with-details", productsController.getAllWithDetails);

router.get("/:id", productsController.get);

router.post("/", isAuthenticated, isAdmin, productsController.create);

router.patch("/:id", isAuthenticated, isAdmin, productsController.update);

router.delete("/:id", isAuthenticated, isAdmin, productsController.delete);

export default router;
