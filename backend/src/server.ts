import express from "express";
import cors from "cors";
import router from "./routes/index.js";
import { env } from "./config/env.js";

import cookieParser from "cookie-parser";
import logger from "./utils/logger.js";

const PORT = env.PORT;
const ORIGIN = env.ORIGIN;

const server = express();

const allowedOrigins = [
  process.env.ORIGIN,
  /^https:\/\/shopy-git-tek-[\w-]+-codeuzzs-projects\.vercel\.app$/,
].filter(Boolean);

server.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      if (
        allowedOrigins.some((allowed) =>
          allowed instanceof RegExp ? allowed.test(origin) : allowed === origin
        )
      ) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  })
);

server.use(express.urlencoded({ extended: false }));
server.use(express.json());
server.use(cookieParser());

server.use("/api", router);

server.listen(PORT, "::", () =>
  logger.info(`API listening on port: ${PORT} http://localhost:8000`)
);
