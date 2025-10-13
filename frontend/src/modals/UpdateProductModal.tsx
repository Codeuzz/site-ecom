import Button from "@/components/Button/Button";
import FieldErrorMessage from "@/components/FieldErrorMessage";
import Modal from "@/components/Modal";
import { fetchCategories } from "@/queries/categories-queries";
import {
  createProductImage,
  fetchProductById,
  updateProduct,
} from "@/queries/products-queries";
import { UpdateProductSchema } from "@/schemas/update-product-schema";
import type { UpdateProductFormType } from "@/types/forms/update-product-form-type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useEffect } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";

interface UpdateProductModalProps {
  productId: string;
  onClose: () => void;
  open: boolean;
}

const UpdateProductModal = ({
  productId,
  onClose,
  open,
}: UpdateProductModalProps) => {
  const queryClient = useQueryClient();

  const { data: categories, isLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });

  const { data: product } = useQuery({
    queryKey: ["product", productId],
    queryFn: () => fetchProductById(productId),
  });

  const productMutation = useMutation({
    mutationFn: updateProduct,
    onSuccess: (data) => {
      console.log("Product updated:", data);
    },
    onError: (err) => {
      console.error("Error updating product:", err);
    },
  });

  const imageMutation = useMutation({
    mutationFn: createProductImage,
    onSuccess: (data) => {
      console.log("Image created:", data);
      queryClient.invalidateQueries({ queryKey: ["productsWithDetails"] });
    },
    onError: (err) => {
      console.error("Error creating image:", err);
    },
  });
  const { register, handleSubmit, reset, formState } =
    useForm<UpdateProductFormType>({
      resolver: zodResolver(UpdateProductSchema),
      defaultValues: {
        name: product?.name,
        price: String(product?.price),
        categoryId: product?.categoryId,
      },
    });

  useEffect(() => {
    if (product) {
      reset({
        name: product.name,
        price: String(product.price),
        categoryId: product.categoryId,
      });
    }
  }, [product, reset]);

  const onSubmit: SubmitHandler<UpdateProductFormType> = async ({
    name,
    price,
    categoryId,
    image,
  }) => {
    console.log("data submitted:", image?.[0]);
    const formData = new FormData();
    let url;
    if (image && image.length > 0) {
      formData.append("file", image?.[0]);
      formData.append("upload_preset", "images-site-ecom");
      const res = await axios.post(
        "https://api.cloudinary.com/v1_1/dj9prxvdl/image/upload",
        formData
      );

      url = res.data.secure_url;
    }

    const product: any = await productMutation.mutateAsync({
      id: productId,
      data: { name, price, categoryId },
    });
    console.log("product ici: ", product);
    const altText = name;
    if (url) {
      imageMutation.mutate({ productId, url, altText });
    }
    reset();
    onClose();
    queryClient.invalidateQueries({ queryKey: ["productsWithDetails"] });
  };

  if (!open || !categories || isLoading) return null;
  return (
    <Modal title="Update Product" onClose={onClose}>
      <form className="flex flex-col gap-3" onSubmit={handleSubmit(onSubmit)}>
        <label className="flex flex-col">
          <span className="font-medium text-sm">Image</span>
          <FieldErrorMessage error={formState.errors.image} />
          <input
            type="file"
            accept="image/*"
            {...register("image")}
            className="border rounded-lg p-1"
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
          disabled={productMutation.isPending}
        >
          Submit
        </Button>
      </form>
    </Modal>
  );
};

export default UpdateProductModal;
