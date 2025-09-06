import { Router } from "express";
import productsRoutes from "./products.routes.ts";
import usersRoutes from "./users.routes.ts";
import categoriesRoutes from "./categories.routes.ts";
import cartsRoutes from "./carts.routes.ts";
import ordersRoutes from "./orders.routes.ts";
import orderItemsRoutes from "./order_items.routes.ts";
import cartItemsRoutes from "./cart_items.routes.ts";
import productImagesRoutes from "./product_images.routes.ts";

const router = Router();

// localhost:8000/api/products
router.use("/products", productsRoutes);

// localhost:8000/api/users
router.use("/users", usersRoutes);

router.use("/categories", categoriesRoutes);

router.use("/carts", cartsRoutes);

router.use("/orders", ordersRoutes);

router.use("/order-items", orderItemsRoutes);

router.use("/cart-items", cartItemsRoutes);

router.use("/product-images", productImagesRoutes);

export default router;
