import { InferSelectModel, InferInsertModel } from "drizzle-orm";
import { cartItems } from "../schemas/cart_items.ts";

export type CartItem = InferSelectModel<typeof cartItems>;
export type NewCartItem = InferInsertModel<typeof cartItems>;
