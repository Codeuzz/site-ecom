import { Router } from "express";
import productsRoutes from "./products.routes.ts";
import usersRoutes from "./users.routes.ts";

const router = Router();

// localhost:8000/products
router.use("/products", productsRoutes);

// localhost:8000/users
router.use("/users", usersRoutes);

export default router;
