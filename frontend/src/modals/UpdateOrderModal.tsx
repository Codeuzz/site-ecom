import FieldErrorMessage from "@/components/FieldErrorMessage";
import Modal from "@/components/Modal";
import { fetchOrderById } from "@/queries/orders-queries";
import { useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { NewOrderSchema } from "@/schemas/new-order-schema";
import type { NewOrderFormType } from "@/types/forms/new-order-form-types";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "@/utils/common";
import { useEffect } from "react";
import Button from "@/components/Button/Button";

interface UpdateOrderModalProps {
  orderId: string;
  onClose: () => void;
  open: boolean;
}

const UpdateOrderModal = ({
  orderId,
  onClose,
  open,
}: UpdateOrderModalProps) => {
  const { data: order } = useQuery({
    queryKey: ["order", orderId],
    queryFn: () => fetchOrderById(orderId),
  });

  console.log(order?.orderItems);

  const { register, formState, reset } = useForm<NewOrderFormType>({
    resolver: zodResolver(NewOrderSchema),
  });

  useEffect(() => {
    if (order) {
      reset({
        total: String(order.total),
        email: order.email,
        shippingAddress: order.shippingAddress,
        status: order.status,
      });
    }
  }, [order, reset]);

  if (!open || !order) return null;

  return (
    <Modal onClose={onClose} title={`Edit Order #${order.orderNumber}`}>
      <form className="flex flex-col gap-2">
        <div className="grid grid-cols-2 gap-2">
          <label className="flex flex-col">
            <span className="font-medium text-sm">Email</span>
            <FieldErrorMessage error={formState.errors.email} />
            <input
              type="email"
              {...register("email")}
              className="border rounded-lg p-1"
            />
          </label>

          <label className="flex flex-col">
            <span className="font-medium text-sm">Status</span>
            <FieldErrorMessage error={formState.errors.status} />
            <select {...register("status")} className="border rounded-lg p-1">
              {["pending", "paid", "shipped", "completed", "cancelled"].map(
                (status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ),
              )}
            </select>
          </label>
          <label className="flex flex-col">
            <span className="font-medium text-sm">Address</span>
            <FieldErrorMessage error={formState.errors.shippingAddress} />
            <textarea
              rows={4}
              {...register("shippingAddress")}
              className="border rounded-lg p-1"
            />
          </label>
          <label className="flex flex-col">
            <span className="font-medium text-sm">Total</span>
            <FieldErrorMessage error={formState.errors.total} />
            <input
              type="number"
              {...register("total")}
              className="border rounded-lg p-1"
            />
          </label>
        </div>
        <div className="flex flex-col bg-white border border-gray-200 rounded-2xl max-h-74 overflow-y-auto">
          {order?.orderItems?.map((item, index) => (
            <div
              key={item.id}
              className={cn(
                "flex justify-between border-b border-gray-200 p-2",
                index === order.orderItems.length - 1 ? "border-0" : "",
              )}
            >
              <div className="flex gap-2 flex-1 items-center">
                <img src={item.imageUrl} className="w-14 h-14 object-contain" />
                <p className="font-semibold">{item.name}</p>
              </div>

              <div className="flex justify-around flex-1 items-center">
                <p>
                  {item.price} € ×{" "}
                  <span className="py-0.5 px-1.5 bg-gray-200 rounded-full">
                    {item.quantity}
                  </span>
                </p>
                <p> {item.price * item.quantity}€</p>
              </div>
            </div>
          ))}
        </div>
        <Button
          action={() => {}}
          style="blue"
          type="submit"
          className="self-end"
        >
          Update
        </Button>
      </form>
    </Modal>
  );
};

export default UpdateOrderModal;
