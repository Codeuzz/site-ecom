import { Router } from "express";
import productsRoutes from "./products.routes.ts";
import usersRoutes from "./users.routes.ts";
import categoriesRoutes from "./categories.routes.ts";

const router = Router();

// localhost:8000/api/products
router.use("/products", productsRoutes);

// localhost:8000/api/users
router.use("/users", usersRoutes);

router.use("/categories", categoriesRoutes);

export default router;
