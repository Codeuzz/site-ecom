import { InferSelectModel, InferInsertModel } from "drizzle-orm";
import { categories } from "../schemas/categories.ts";

export type Category = InferSelectModel<typeof categories>;
export type NewCategory = InferInsertModel<typeof categories>;
