import api from "@/api/axios";
import type { ProductImageType } from "@/types/Types";

export const fetchProductsImages = async (): Promise<ProductImageType[]> => {
  const res = await api.get<{ data: ProductImageType[] }>("product-images");

  return res.data.data;
};
