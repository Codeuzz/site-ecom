import argon2 from "argon2";
import logger from "./logger.ts";

export const hashPassword = async (password: string) => {
  try {
    return await argon2.hash(password);
  } catch (err) {
    logger.error("Error hashing the password");
  }
};

export const verifyPassword = async (hashed: string, clear: string) => {
  try {
    const verify = await argon2.verify(hashed, clear);
    return verify;
  } catch (err) {
    logger.error("Error verifying password", err);
  }
};
