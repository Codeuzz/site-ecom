import express from "express";
import cors from "cors";
import router from "./routes/index.js";
import { env } from "./config/env.js";

import cookieParser from "cookie-parser";
import logger from "./utils/logger.js";

console.log(process.env.PORT);
const PORT = env.PORT;
const ORIGIN = env.ORIGIN;

const server = express();

server.use(
  cors({
    origin: ORIGIN,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  })
);

server.use(express.urlencoded({ extended: false }));
server.use(express.json());
server.use(cookieParser());

server.use(router);

server.listen(PORT, () =>
  logger.info(`API listening on port: ${PORT} http://localhost:8000`)
);
