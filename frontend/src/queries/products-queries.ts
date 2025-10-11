import api from "@/api/axios";
import type { NewProductFormType } from "@/types/forms/new-product-form-types";
import type { UpdateProductFormType } from "@/types/forms/update-product-form-type";
import type {
  ImagePayloadType,
  ProductImageType,
  ProductsType,
  ProductWithCategoryAndImagesType,
} from "@/types/Types";

export const fetchProductsImages = async (): Promise<ProductImageType[]> => {
  const res = await api.get<{ data: ProductImageType[] }>("product-images");

  return res.data.data;
};

export const fetchImagesByProductId = async (
  id: string
): Promise<ProductImageType[]> => {
  try {
    if (!id) {
      console.log("productId is necessary");
    }
    const res = await api.get<{ data: ProductImageType[] }>(`/products/${id}`);

    return res.data.data.filter(
      (productImage) => productImage.productId === id
    );
  } catch (err: any) {
    const message = err instanceof Error ? err.message : "Unknown error";
    throw new Error(`Error fetching product images: ${message}`);
  }
};

export const createProductImage = async ({
  productId,
  url,
  altText,
}: ImagePayloadType) => {
  try {
    if (!productId) {
      console.log("productId is necessary");
    }
    const res = await api.post<{ data: ImagePayloadType }>(`/product-images/`, {
      productId,
      url,
      altText,
    });

    console.log("image res.data: ", res.data);
    return res.data.data;
  } catch (err: any) {
    const message = err instanceof Error ? err.message : "Unknown error";
    throw new Error(`Error posting product images: ${message}`);
  }
};

export const fetchProductById = async (
  id: string
): Promise<ProductWithCategoryAndImagesType> => {
  try {
    if (!id) {
      console.log("productId is necessary");
    }
    const res = await api.get<{ data: ProductWithCategoryAndImagesType }>(
      `/products/${id}`
    );

    return res.data.data;
  } catch (err: any) {
    const message = err instanceof Error ? err.message : "Unknown error";
    throw new Error(`Error fetching product: ${message}`);
  }
};

export const fetchProductsWithDetails = async (): Promise<
  ProductWithCategoryAndImagesType[]
> => {
  try {
    const res = await api.get<{ data: ProductWithCategoryAndImagesType[] }>(
      `/products/with-details`
    );

    return res.data.data;
  } catch (err: any) {
    const message = err instanceof Error ? err.message : "Unknown error";
    throw new Error(`Error fetching product: ${message}`);
  }
};

export const fetchProducts = async (
  ids?: string[]
): Promise<ProductsType[]> => {
  try {
    if (ids) {
      const res = await Promise.all(
        ids.map((id) => api.get<{ data: ProductsType }>(`/products/${id}`))
      );
      return res.map((r) => r.data.data);
    } else {
      const res = await api.get<{ data: ProductsType[] }>(`/products/`);

      return res.data.data;
    }
  } catch (err: any) {
    const message = err instanceof Error ? err.message : "Unknown error";
    throw new Error(`Error fetching product: ${message}`);
  }
};

export const createProduct = async ({
  name,
  price,
  categoryId,
}: NewProductFormType): Promise<NewProductFormType> => {
  try {
    const res = await api.post<{ data: NewProductFormType }>("/products", {
      name,
      price,
      categoryId,
    });
    return res.data.data;
  } catch (err: any) {
    const message = err instanceof Error ? err.message : "Unknown error";
    throw new Error(`Error creating product: ${message}`);
  }
};

export const deleteProducts = async (selectedIds: string[]) => {
  try {
    const res = await Promise.all(
      selectedIds.map((id) => api.delete(`/products/${id}`))
    );
    return res.map((r) => r.data.data);
  } catch (err: any) {
    const message = err instanceof Error ? err.message : "Unknown error";
    throw new Error(`Error fetching product: ${message}`);
  }
};

export const updateProduct = async ({
  id,
  data,
}: {
  id: string;
  data: UpdateProductFormType;
}) => {
  try {
    const res = await api.patch<{ data: UpdateProductFormType }>(
      `/products/${id}`,
      data
    );
    return res.data.data;
  } catch (err: any) {
    const message = err instanceof Error ? err.message : "Unknown error";
    throw new Error(`Error updating product: ${message}`);
  }
};
