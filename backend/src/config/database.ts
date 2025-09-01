import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import * as schema from "../schemas/index.ts";
import { env } from "./env.ts";

const { DATABASE_URL } = env;

const client = postgres(DATABASE_URL);

export const database = drizzle(client, { schema });
