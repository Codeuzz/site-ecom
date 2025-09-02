import Router from "express";
import usersController from "../controllers/users.controller.ts";

const router = Router();

router.get("/", usersController.getAll);

router.get("/:id", usersController.get);

router.get("/by-email/:email", usersController.getByCredentials);

router.post("/", usersController.create);

router.patch("/:id", usersController.update);

router.delete("/:id", usersController.delete);

export default router;
