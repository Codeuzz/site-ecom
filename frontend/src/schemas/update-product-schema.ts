import z from "zod";
import { MAX_FILE_SIZE } from "./new-product-schema";
import { ACCEPTED_IMAGE_TYPES } from "./new-product-schema";

export const UpdateProductSchema = z.object({
  name: z.string().optional(),
  price: z.string().optional(),
  categoryId: z.string().optional(),
  image: z
    .any()
    .refine(
      (files) => !files || !files[0] || files[0].size <= MAX_FILE_SIZE,
      `Max image size is 5MB.`
    )
    .refine(
      (files) =>
        !files || !files[0] || ACCEPTED_IMAGE_TYPES.includes(files[0].type),
      "Only .jpg, .jpeg, .png and .webp formats are supported."
    )
    .optional(),
});
