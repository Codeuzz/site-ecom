import api from "@/api/axios";
import type { NewOrderFormType } from "@/types/forms/new-order-form-types";
import type { OrderType } from "@/types/Types";

export const fetchOrders = async (ids?: string[]): Promise<OrderType[]> => {
  try {
    if (ids) {
      const res = await Promise.all(
        ids.map((id) => api.get<{ data: OrderType }>(`/orders/${id}`))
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
  data: NewOrderFormType
): Promise<{ id: string }> => {
  try {
    const res = await api.post<{ data: { id: string } }>("/orders", data);
    return res.data.data;
  } catch (err: any) {
    const message = err instanceof Error ? err.message : "Unknown error";
    throw new Error(`Error creating order: ${message}`);
  }
};
