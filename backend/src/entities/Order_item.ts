import { InferSelectModel, InferInsertModel } from "drizzle-orm";
import { orderItems } from "../schemas/order_items.ts";

export type OrderItem = InferSelectModel<typeof orderItems>;
export type NewOrderItem = InferInsertModel<typeof orderItems>;
