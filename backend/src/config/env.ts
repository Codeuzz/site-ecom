import dotenv from "dotenv";

dotenv.config();

export const env = {
  PORT: parseInt(process.env.PORT!),
  ORIGIN: process.env.ORIGIN!,
  DATABASE_URL: process.env.DATABASE_URL!,
};
