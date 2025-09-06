import { InferSelectModel, InferInsertModel } from "drizzle-orm";
import { productImages } from "../schemas/product_images.ts";

export type ProductImage = InferSelectModel<typeof productImages>;
export type NewProductImage = InferInsertModel<typeof productImages>;
