import type { OrderStatusEnum } from "../Types";

export type NewOrderFormType = {
  total: string;
  status: OrderStatusEnum;
  shippingAddress: string;
  email: string;
};
