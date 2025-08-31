import express from "express";
import { APIResponse } from "../utils/response.js";
import logger from "../utils/logger.js";

const router = express.Router();

router.get("/products", (req, res) => {
  APIResponse(res, ["papier", "crayon"], "get products", 200);
  logger.info("[GET] posts");
});

export default router;
