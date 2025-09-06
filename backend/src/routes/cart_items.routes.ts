import Router from "express";
import cartItemsController from "../controllers/cart_items.controller.ts";

const router = Router();

router.get("/", cartItemsController.getAll);

router.get("/:id", cartItemsController.get);

router.post("/", cartItemsController.create);

router.patch("/:id", cartItemsController.update);

router.delete("/:id", cartItemsController.delete);

export default router;
