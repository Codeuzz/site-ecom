import { z } from "zod";

export const userRegisterValidation = z.object({
  firstname: z.string(),
  lastname: z.string(),
  email: z.string().trim(),
  password: z
    .string()
    .trim()
    .min(6, {
      message: "Password must contain at least 6 characters",
    })
    .regex(/[0-9]/, {
      message: "Password must contain at least one number",
    })
    .regex(/[!@#$%^&*(),.?":{}|<>]/, {
      message:
        'Password must contain at least one special character !@#$%^&*(),.?":{}|<>',
    }),
});
