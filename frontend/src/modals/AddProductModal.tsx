import Button from "@/components/Button/Button";
import FieldErrorMessage from "@/components/FieldErrorMessage";
import { fetchCategories } from "@/queries/categories-queries";
import { createProduct, createProductImage } from "@/queries/products-queries";
import { NewProductSchema } from "@/schemas/new-product-schema";
import type { NewProductFormType } from "@/types/forms/new-product-form-types";

import Modal from "@components/Modal";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useForm, type SubmitHandler } from "react-hook-form";

interface AddProductModalProps {
  open: boolean;
  onClose: () => void;
}
const AddProductModal = ({ open, onClose }: AddProductModalProps) => {
  const { data: categories, isLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });
  const queryClient = useQueryClient();

  const productMutation = useMutation({
    mutationFn: createProduct,
    onSuccess: (data) => {
      console.log("Product created:", data);
    },
    onError: (err) => {
      console.error("Error creating product:", err);
    },
  });

  const imageMutation = useMutation({
    mutationFn: createProductImage,
    onSuccess: (data) => {
      console.log("Image created:", data);
      queryClient.invalidateQueries({ queryKey: ["productsWithDetails"] });
      reset();
      onClose();
    },
    onError: (err) => {
      console.error("Error creating image:", err);
    },
  });

  const { register, handleSubmit, reset, formState } =
    useForm<NewProductFormType>({
      resolver: zodResolver(NewProductSchema),
    });

  const onSubmit: SubmitHandler<NewProductFormType> = async ({
    name,
    price,
    categoryId,
    image,
  }) => {
    console.log("data submitted:", image?.[0]);
    const formData = new FormData();
    let url;
    if (image) {
      formData.append("file", image?.[0]);
      formData.append("upload_preset", "images-site-ecom");
      const res = await axios.post(
        "https://api.cloudinary.com/v1_1/dj9prxvdl/image/upload",
        formData
      );

      url = res.data.secure_url;
    }

    const product: any = await productMutation.mutateAsync({
      name,
      price,
      categoryId,
      image: url,
    });
    console.log("product ici: ", product);
    const productId = await product[0].id;
    const altText = name;
    imageMutation.mutate({ productId, url, altText });
    queryClient.invalidateQueries({ queryKey: ["productsWithDetails"] });
  };

  if (!open || !categories || isLoading) return null;
  return (
    <Modal title="Add New Product" onClose={onClose}>
      <form className="flex flex-col gap-3" onSubmit={handleSubmit(onSubmit)}>
        <label className="flex flex-col">
          <span className="font-medium text-sm">Image</span>
          <FieldErrorMessage error={formState.errors.image} />
          <input
            type="file"
            accept="image/*"
            {...register("image")}
            className="border rounded-lg p-1"
            // onChange={async (e) => {
            //   const file = e.target.files?.[0];
            //   if (!file) return;

            //   const formData = new FormData();
            //   formData.append("file", file);
            //   formData.append("upload_preset", "images-site-ecom");

            //   const res = await axios.post(
            //     "https://api.cloudinary.com/v1_1/dj9prxvdl/image/upload",
            //     formData
            //   );

            //   const data = res.data;
            //   console.log("Cloudinary URL:", data.secure_url);
            // }}
          />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col">
            <span className="font-medium text-sm">Name</span>{" "}
            <input
              {...register("name")}
              type="text"
              className="border border-line-2 rounded-lg focus:outline-none p-1"
            />
          </label>
          <label className="flex flex-col">
            <span className="font-medium text-sm">Price</span>{" "}
            <input
              {...register("price")}
              type="number"
              className="border border-line-2 rounded-lg focus:outline-none p-1"
            />
          </label>
          <label className="flex flex-col">
            <span className="font-medium text-sm">Category</span>{" "}
            <select
              {...register("categoryId")}
              className="border border-line-2 rounded-lg focus:outline-none p-1 capitalize"
            >
              {categories.map((cat) => (
                <option value={cat.id} key={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <Button
          type="submit"
          style="blue"
          action={() => ""}
          className="self-end p-2.5"
        >
          Submit
        </Button>
      </form>
    </Modal>
  );
};

export default AddProductModal;
