import Button from "@/components/Button/Button";
import FieldErrorMessage from "@/components/FieldErrorMessage";
import { useCartContext } from "@/context/CartContext";
import { createOrder, createOrderItems } from "@/queries/orders-queries";
import { fetchProductsImages } from "@/queries/products-queries";
import { NewOrderSchema } from "@/schemas/new-order-schema";
import type { NewOrderFormType } from "@/types/forms/new-order-form-types";
import type { ProductImageType } from "@/types/Types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const CheckoutPage = () => {
  const { cart, setCart } = useCartContext();
  const navigate = useNavigate();
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  if (cart.cartItems.length === 0) {
    return (
      <div className="flex items-center justify-center p-5">
        <h2>Ooopss your cart is empty :{"("}</h2>
      </div>
    );
  }

  useEffect(() => {
    cart.cartItems.forEach((item) => {
      setQuantities((prev) => ({
        ...prev,
        [item.item.id]: item.quantity,
      }));
    });
  }, [cart]);

  const { data: images = [] } = useQuery<ProductImageType[]>({
    queryKey: ["productImages", cart.cartItems.map((p) => p.item.id)],
    queryFn: fetchProductsImages,
    enabled: !!cart,
  });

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
      setCart({ cartItems: [] });
      reset();
    },
    onError: (err) => {
      console.error("Error creating order items:", err);
    },
  });

  const { register, reset, getValues, formState, setError } =
    useForm<NewOrderFormType>({
      resolver: zodResolver(NewOrderSchema),
    });
  const onSubmit: SubmitHandler<NewOrderFormType> = async (
    data: NewOrderFormType,
  ) => {
    if (!data.email || !data.shippingAddress || cart.cartItems.length === 0) {
      if (!data.email) {
        setError("email", { type: "required", message: "Email is required" });
      }
      if (!data.shippingAddress) {
        setError("shippingAddress", {
          type: "required",
          message: "Shipping address is required",
        });
        return;
      }
    }

    const newOrder: { id: string; guestKey: string } =
      await orderMutation.mutateAsync(data);
    await orderItemsMutation.mutateAsync({
      items: cart.cartItems.map((item) => item.item.id),
      orderId: newOrder.id,
      quantities: quantities,
    });
    navigate(`/orders/view/${newOrder.guestKey}`);
  };

  const imagesMap = images.reduce<Record<string, string>>((acc, img) => {
    if (!acc[img.productId]) acc[img.productId] = img.url;
    return acc;
  }, {});

  const total = cart.cartItems.reduce(
    (acc, cur) => acc + cur.quantity * cur.item.price,
    0,
  );

  return (
    <div className="flex flex-col lg:flex-row min-h-screen">
      <div className="flex-1 bg-white/5 border-r-2 border-r-line-2 flex flex-col gap-10 px-10 py-5 items-center">
        <h2 className="self-start">Checkout</h2>
        <form className="flex flex-col justify-center gap-4 w-80">
          <h3 className="text-lg!">Shipping information</h3>

          <div className="flex flex-col justify-center gap-7">
            <FieldErrorMessage error={formState.errors.email} />
            <label className="flex flex-col gap-1">
              <span className="text-white font-semibold">Email</span>
              <input
                {...register("email")}
                required
                type="email"
                placeholder="email"
                className="border border-line-2 rounded-lg focus:outline-none p-2 placeholder:text-text-2 text-text-2"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-white font-semibold">Shipping address</span>
              <textarea
                required
                {...register("shippingAddress")}
                rows={4}
                placeholder={`Full Name
Street Address
City, ZIP Code
Country`}
                className="border border-line-2 rounded-lg focus:outline-none p-2 placeholder:text-text-2 text-text-2 resize-none"
              />
            </label>
          </div>
        </form>
      </div>
      <div className="flex-1 bg-secondary-bg flex flex-col gap-6 px-10 py-5">
        <h3 className="text-lg!">Review your cart</h3>
        <div className="p-4 rounded-lg bg-gray-50 flex flex-col gap-4">
          {cart.cartItems.map((cartItem) => (
            <div className="flex justify-between" key={cartItem.item.id}>
              <div className="flex gap-3">
                <img className="max-w-24" src={imagesMap[cartItem.item.id]} />
                <div className="flex flex-col gap-1 justify-between">
                  <div>
                    <p className="!text-lg">{cartItem.item.name}</p>
                    <p className="text-black">{cartItem.quantity}x</p>
                  </div>

                  <p className="text-black font-bold">
                    {cartItem.quantity * cartItem.item.price}€
                  </p>
                </div>
              </div>
            </div>
          ))}
          <div className="pt-5">
            <p className="text-lg! font-semibold">Total: {total}€</p>
          </div>
        </div>
        <Button
          style="blue"
          className="py-3 text-xl!"
          action={() =>
            onSubmit({
              total: total.toString(),
              status: "paid",
              shippingAddress: getValues("shippingAddress"),
              email: getValues("email"),
            })
          }
        >
          Pay Now
        </Button>
      </div>
    </div>
  );
};

export default CheckoutPage;

// onSuccess clear cart, thank customer and send link + email with link to track status
