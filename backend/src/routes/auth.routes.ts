import { Router } from "express";
import authController from "../controllers/auth.controller.ts";

const router = Router();

router.post("/login", authController.login);

router.post("/register", authController.register);

router.get("/logout", authController.logout);

export default router;
