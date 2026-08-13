import api from "@/api/axios";
import type { NewOrderFormType } from "@/types/forms/new-order-form-types";
import type {
  OrderType,
  OrderTypeWithItems,
  ProductWithCategoryAndImagesType,
} from "@/types/Types";
import { fetchProductById } from "./products-queries";

export const fetchOrders = async (ids?: string[]): Promise<OrderType[]> => {
  try {
    if (ids) {
      const res = await Promise.all(
        ids.map((id) => api.get<{ data: OrderType }>(`/orders/${id}`)),
      );
      return res.map((r) => r.data.data);
    } else {
      const res = await api.get<{ data: OrderType[] }>(`/orders/`);

      return res.data.data;
    }
  } catch (err: any) {
    const message = err instanceof Error ? err.message : "Unknown error";
    throw new Error(`Error fetching orders: ${message}`);
  }
};

export const createOrder = async (
  data: NewOrderFormType,
): Promise<{ id: string; guestKey: string }> => {
  try {
    const res = await api.post<{ data: { id: string; guestKey: string }[] }>(
      "/orders",
      data,
    );
    return res.data.data[0];
  } catch (err: any) {
    const message = err instanceof Error ? err.message : "Unknown error";
    throw new Error(`Error creating order: ${message}`);
  }
};

export const createOrderItems = async (
  items: string[],
  orderId: string,
  quantities: Record<string, number>,
): Promise<{ id: string }[]> => {
  try {
    const results = await Promise.all(
      items.map(async (itemId) => {
        const product: ProductWithCategoryAndImagesType =
          await fetchProductById(itemId);

        const newOrderItemData = {
          orderId: orderId,
          productId: itemId,
          name: product.name,
          quantity: quantities[itemId] ?? 1,
          price: product.price,
          imageUrl: product.productImage[0]?.url || "",
        };

        const res = await api.post<{ data: { id: string } }>(
          `/order-items/`,
          newOrderItemData,
        );
        return res.data.data;
      }),
    );
    return results;
  } catch (err: any) {
    const message = err instanceof Error ? err.message : "Unknown error";
    throw new Error(`Error creating order: ${message}`);
  }
};

export const deleteOrders = async (selectedIds: string[]) => {
  try {
    const res = await Promise.all(
      selectedIds.map((id) => api.delete(`/orders/${id}`)),
    );
    return res.map((r) => r.data.data);
  } catch (err: any) {
    const message = err instanceof Error ? err.message : "Unknown error";
    throw new Error(`Error deleting orders: ${message}`);
  }
};

export const fetchOrderByGuestKey = async (
  guestKey: string,
): Promise<OrderTypeWithItems> => {
  if (!guestKey) {
    throw new Error("product guestKey is required");
  }
  try {
    const res = await api.get<{ data: OrderTypeWithItems }>(
      `/orders/view/${guestKey}`,
    );

    return res.data.data;
  } catch (err: any) {
    const message = err instanceof Error ? err.message : "Unknown error";
    throw new Error(`Error fetching order: ${message}`);
  }
};

export const fetchOrderById = async (
  id: string,
): Promise<OrderTypeWithItems> => {
  if (!id) {
    throw new Error("product id is required");
  }
  try {
    const res = await api.get<{ data: OrderTypeWithItems }>(`/orders/${id}`);

    return res.data.data;
  } catch (err: any) {
    const message = err instanceof Error ? err.message : "Unknown error";
    throw new Error(`Error fetching order: ${message}`);
  }
};
