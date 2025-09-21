import z from "zod";

export const editPasswordSchema = z
  .object({
    email: z.email("Invalid email"),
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
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export const editPasswordPayloadSchema = editPasswordSchema.omit({
  confirmPassword: true,
  email: true,
});

export type EditPasswordPayload = z.infer<typeof editPasswordPayloadSchema>;
