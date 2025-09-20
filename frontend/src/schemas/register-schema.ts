import z from "zod";

export const registerSchema = z.object({
  firstname: z.string(),
  lastname: z.string(),
  email: z.email("Invalid email"),
  password: z.string().min(1, "Password is required"),
});
