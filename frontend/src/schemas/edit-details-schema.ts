import z from "zod";

export const editDetailsSchema = z.object({
  firstname: z.string(),
  lastname: z.string(),
  email: z.email("Invalid email"),
});
