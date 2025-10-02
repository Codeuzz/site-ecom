import z from "zod";

export const NewProductSchema = z.object({
  name: z.string(),
  price: z.string(),
  categoryId: z.string(),
});
