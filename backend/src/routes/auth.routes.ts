import { Router } from "express";
import authController from "../controllers/auth.controller.ts";
import { isAuthenticated } from "../middlewares/isAuthenticated.ts";
import { isAdmin } from "../middlewares/isAdmin.ts";

const router = Router();

router.post("/login", authController.login);

router.post("/register", isAuthenticated, isAdmin, authController.register);

router.get("/logout", isAuthenticated, authController.logout);

router.get("/me", isAuthenticated, authController.checkAuth);

export default router;
