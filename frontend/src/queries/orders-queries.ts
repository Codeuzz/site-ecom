import api from "@/api/axios";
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
