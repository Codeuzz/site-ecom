import express from "express";

const router = express.Router();

router.get("/products", (req, res) => {
  res.send("list of products");
});

export default router;
