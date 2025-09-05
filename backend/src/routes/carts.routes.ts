import Router from "express";
import cartsController from "../controllers/carts.controller.ts";

const router = Router();

router.get("/", cartsController.getAll);

router.get("/:id", cartsController.get);

router.post("/", cartsController.create);

router.patch("/:id", cartsController.update);

router.delete("/:id", cartsController.delete);

export default router;
