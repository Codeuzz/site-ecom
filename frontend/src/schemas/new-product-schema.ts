import z from "zod";
export const MAX_FILE_SIZE = 5000000;
export const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];
export const NewProductSchema = z.object({
  name: z.string(),
  price: z.string(),
  categoryId: z.string(),
  image: z
    .any()
    .refine(
      (files) => files?.[0].size <= MAX_FILE_SIZE,
      `Max image size is 5MB.`
    )
    .refine(
      (files) => ACCEPTED_IMAGE_TYPES.includes(files?.[0].type),
      "Only .jpg, .jpeg, .png and .webp formats are supported."
    ),
});
