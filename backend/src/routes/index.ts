import { Router } from "express";
import productRoutes from "./products.routes.js";

const router = Router();

// localhost:8000/products
router.use("/products", productRoutes);

export default router;
