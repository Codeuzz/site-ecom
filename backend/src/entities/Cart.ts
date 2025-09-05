import { InferSelectModel, InferInsertModel } from "drizzle-orm";
import { carts } from "../schemas/carts.ts";

export type Cart = InferSelectModel<typeof carts>;
export type NewCart = InferInsertModel<typeof carts>;
