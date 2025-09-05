import { Router } from "express";
import productsRoutes from "./products.routes.ts";
import usersRoutes from "./users.routes.ts";
import categoriesRoutes from "./categories.routes.ts";
import cartsRoutes from "./carts.routes.ts";
import ordersRoutes from "./orders.routes.ts";

const router = Router();

// localhost:8000/api/products
router.use("/products", productsRoutes);

// localhost:8000/api/users
router.use("/users", usersRoutes);

router.use("/categories", categoriesRoutes);

router.use("/carts", cartsRoutes);

router.use("/orders", ordersRoutes);

export default router;
