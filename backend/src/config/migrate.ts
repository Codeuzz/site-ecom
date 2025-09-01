import logger from "../utils/logger.ts";
import { database } from "./database.ts";
import { migrate } from "drizzle-orm/postgres-js/migrator";

async function main() {
  logger.info("Migrating database...");
  await migrate(database, { migrationsFolder: "src/migrations" });
  logger.success("Database migrated successfully!");

  await database.$client.end();
}

main();
