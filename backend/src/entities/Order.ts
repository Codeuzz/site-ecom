import { InferSelectModel, InferInsertModel } from "drizzle-orm";
import { orders } from "../schemas/orders.ts";

export type Order = InferSelectModel<typeof orders>;
export type NewOrder = InferInsertModel<typeof orders>;
