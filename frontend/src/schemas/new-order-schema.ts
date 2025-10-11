import z from "zod";

export const NewOrderSchema = z.object({
  total: z.string(),
  status: z.enum(["pending", "paid", "shipped", "completed", "cancelled"]),
  shippingAddress: z.string(),
  email: z.email("Invalid email"),
});
