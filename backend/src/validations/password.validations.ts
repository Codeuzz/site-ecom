import { z } from "zod";

export const passwordUpdateValidation = z.object({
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
