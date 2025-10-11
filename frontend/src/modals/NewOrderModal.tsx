import Button from "@/components/Button/Button";
import FieldErrorMessage from "@/components/FieldErrorMessage";
import { createOrder, createOrderItems } from "@/queries/orders-queries";
import { fetchProductsWithDetails } from "@/queries/products-queries";
import { NewOrderSchema } from "@/schemas/new-order-schema";
import type { NewOrderFormType } from "@/types/forms/new-order-form-types";

import Modal from "@components/Modal";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm, type SubmitHandler } from "react-hook-form";

interface NewOrderModalProps {
  open: boolean;
  onClose: () => void;
}
const NewOrderModal = ({ open, onClose }: NewOrderModalProps) => {
  const { data: products, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProductsWithDetails,
  });
  const queryClient = useQueryClient();

  const orderMutation = useMutation({
    mutationFn: createOrder,
    onSuccess: (data) => {
      console.log("Order created:", data);
    },
    onError: (err) => {
      console.error("Error creating order:", err);
    },
  });

  const orderItemsMutation = useMutation({
    mutationFn: ({ items, orderId }: { items: string[]; orderId: string }) =>
      createOrderItems(items, orderId),
    onSuccess: (data) => {
      console.log("Order items were created:", data);
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      reset();
      onClose();
    },
    onError: (err) => {
      console.error("Error creating order items:", err);
    },
  });

  const { register, handleSubmit, reset, formState } =
    useForm<NewOrderFormType>({
      resolver: zodResolver(NewOrderSchema),
    });

  // must fix newOrderId type & name
  const onSubmit: SubmitHandler<NewOrderFormType> = async (
    data: NewOrderFormType
  ) => {
    const newOrderId: any = await orderMutation.mutateAsync(data);
    console.log("newOrderId:", newOrderId);
    await orderItemsMutation.mutateAsync({
      items: ["8c3b1a04-64f0-40ce-9ef8-3eb11c4079a2"],
      orderId: newOrderId[0].id,
    });
    queryClient.invalidateQueries({ queryKey: ["productsWithDetails"] });
  };

  if (!open || !products || isLoading) return null;
  return (
    <Modal
      title="Place a New Order"
      subtitle="Enter customer information and order details to proceed."
      onClose={onClose}
    >
      <form className="flex flex-col gap-6" onSubmit={handleSubmit(onSubmit)}>
        <div className="flex gap-3">
          <label className="flex flex-col flex-1">
            <div className="flex gap-2 items-center">
              <span className="font-medium text-sm">Email</span>
              <FieldErrorMessage error={formState.errors.email} />
            </div>
            <input
              type="text"
              {...register("email")}
              className="border p-1 rounded-lg"
            />
          </label>
          <label className="flex flex-col flex-1">
            <span className="font-medium text-sm">Total</span>
            <input
              type="number"
              {...register("total")}
              className="border rounded-lg p-1"
            />
          </label>
        </div>
        <div className="flex gap-3">
          <label className="flex flex-col flex-1">
            <span className="font-medium text-sm">Shipping Address</span>
            <textarea
              rows={4}
              placeholder={`Full Name
Street Address
City, ZIP Code
Country`}
              {...register("shippingAddress")}
              className="border border-line-2 rounded-lg focus:outline-none p-1"
            />
          </label>
          <label className="flex flex-col flex-1">
            <span className="font-medium text-sm">Status</span>
            <select
              {...register("status")}
              className="border border-line-2 rounded-lg focus:outline-none p-1 capitalize"
            >
              {["pending", "paid", "shipped", "completed", "cancelled"].map(
                (status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                )
              )}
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

export default NewOrderModal;
