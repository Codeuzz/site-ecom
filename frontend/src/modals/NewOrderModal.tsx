import Button from "@/components/Button/Button";
import FieldErrorMessage from "@/components/FieldErrorMessage";
import { createOrder, createOrderItems } from "@/queries/orders-queries";
import { fetchProductsWithDetails } from "@/queries/products-queries";
import { NewOrderSchema } from "@/schemas/new-order-schema";
import type { NewOrderFormType } from "@/types/forms/new-order-form-types";
import TrashIcon from "@icons/trash.svg?react";
import CaretUpIcon from "@icons/caret-up.svg?react";
import CaretDownIcon from "@icons/caret-down.svg?react";

import Modal from "@components/Modal";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";

interface NewOrderModalProps {
  open: boolean;
  onClose: () => void;
}
const NewOrderModal = ({ open, onClose }: NewOrderModalProps) => {
  const [selectedProductId, setSelectedProductId] = useState("");
  const [selectedProductsIds, setSelectedProductsIds] = useState<string[]>([]);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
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
    mutationFn: ({
      items,
      orderId,
      quantities,
    }: {
      items: string[];
      orderId: string;
      quantities: Record<string, number>;
    }) => createOrderItems(items, orderId, quantities),
    onSuccess: (data) => {
      console.log("Order items were created:", data);
    },
    onError: (err) => {
      console.error("Error creating order items:", err);
    },
  });

  const onSubmit: SubmitHandler<NewOrderFormType> = async (
    data: NewOrderFormType,
  ) => {
    const newOrder: { id: string } = await orderMutation.mutateAsync(data);
    await orderItemsMutation.mutateAsync({
      items: selectedProductsIds,
      orderId: newOrder.id,
      quantities,
    });
    queryClient.invalidateQueries({ queryKey: ["orders"] });
    setSelectedProductsIds([]);
    reset();
    onClose();
  };

  const addItem = () => {
    if (!selectedProductId) return;
    setSelectedProductsIds((prev) => [...prev, selectedProductId]);
    setQuantities((prev) => ({
      ...prev,
      [selectedProductId]: prev[selectedProductId] ?? 1,
    }));
    console.log("added item");
  };

  const increment = (id: string) => {
    console.log(quantities);

    setQuantities((prev) => ({ ...prev, [id]: prev[id] + 1 }));
  };

  const decrement = (id: string) =>
    setQuantities((prev) => ({ ...prev, [id]: Math.max(1, prev[id] - 1) }));

  const addedProducts = products?.filter((p) =>
    selectedProductsIds.includes(p.id),
  );

  const { register, handleSubmit, reset, formState, setValue } =
    useForm<NewOrderFormType>({
      resolver: zodResolver(NewOrderSchema),
    });

  useEffect(() => {
    const totalPrice = addedProducts?.reduce(
      (sum, p) => sum + Number(p.price) * (quantities[p.id] ?? 1),
      0,
    );
    setValue("total", Number.parseFloat(String(totalPrice)).toFixed(2));
  }, [addedProducts, setValue]);
  useEffect(() => {
    if (products?.length && !selectedProductId) {
      setSelectedProductId(products[0].id);
    }
  }, [products]);

  if (!open || !products || isLoading || !addedProducts) return null;

  return (
    <Modal
      title="Create an Order"
      subtitle="Enter customer information and order details to proceed."
      onClose={onClose}
    >
      <form className="flex flex-col gap-6" onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col gap-4 items-center">
          <div className="flex gap-5 items-end justify-center">
            <label className="flex flex-col items-center">
              <span className="font-medium">Select Products</span>
              <select
                className="border border-line-2 rounded-lg focus:outline-none p-1 capitalize"
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
              >
                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name}
                  </option>
                ))}
              </select>
            </label>
            <Button action={addItem} style="blue" className="px-4 ">
              Add
            </Button>
          </div>
          {addedProducts.length > 0 && (
            <ul className="shadow-inner shadow-new-blue py-4 rounded-lg max-h-30 overflow-y-auto scrollbar-thin  scrollbar-thumb-blue-500 scrollbar-track-gray-200 w-1/2">
              {addedProducts.map((product) => (
                <li
                  className="flex gap-2 items-center justify-between border-b-1 border-blue-300 py-0.5 px-4"
                  key={product.id}
                >
                  <span className="flex gap-2 items-center">
                    <button
                      className="text-text-2 hover:text-red-500"
                      onClick={() =>
                        setSelectedProductsIds((prev) =>
                          prev.filter((id) => id !== product.id),
                        )
                      }
                    >
                      <TrashIcon />
                    </button>
                    <img
                      className="w-10 h-10"
                      src={product.productImage[0].url}
                      alt={product.productImage[0].altText}
                      loading="lazy"
                    />
                    <p>{product.name}</p>
                  </span>
                  <span className="flex gap-1 items-center">
                    <p>{quantities[product.id]}</p>
                    <span className="flex flex-col gap-0">
                      <Button
                        style="transparent"
                        className="!border-none p-0"
                        action={() => increment(product.id)}
                      >
                        <CaretUpIcon className="w-5 h-5" />
                      </Button>
                      <Button
                        disabled={quantities[product.id] === 1}
                        style="transparent"
                        className="!border-none p-0"
                        action={() => decrement(product.id)}
                      >
                        <CaretDownIcon className="w-5 h-5" />
                      </Button>
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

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
              step="0.01"
              {...register("total")}
              className="border rounded-lg p-1"
              onChange={(e) => setValue("total", e.target.value)}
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
              required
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
                ),
              )}
            </select>
          </label>
        </div>

        <Button
          type="submit"
          style="blue"
          action={() => ""}
          className="self-end p-2.5"
          disabled={orderMutation.isPending}
        >
          Submit
        </Button>
      </form>
    </Modal>
  );
};

export default NewOrderModal;
