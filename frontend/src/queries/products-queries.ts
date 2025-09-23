import api from "@/api/axios";
import type { ProductImageType, ProductsType } from "@/types/Types";

export const fetchProductsImages = async (): Promise<ProductImageType[]> => {
  const res = await api.get<{ data: ProductImageType[] }>("product-images");

  return res.data.data;
};

export const fetchProductById = async (id: string): Promise<ProductsType> => {
  try {
    if (!id) {
      console.log("productId is necessary");
    }
    const res = await api.get<{ data: ProductsType }>(`/products/${id}`);

    return res.data.data;
  } catch (err: any) {
    const message = err instanceof Error ? err.message : "Unknown error";
    throw new Error(`Error fetching product: ${message}`);
  }
};
