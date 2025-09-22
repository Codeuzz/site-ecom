import { cn } from "@/utils/common";
import Button from "./Button/Button";
import CrossIcon from "@icons/cross.svg?react";
import { useCartContext } from "@/context/CartContext";
import { useQuery } from "@tanstack/react-query";
import { fetchProductsImages } from "@/queries/products-queries";
import type { CartItemType, ProductImageType } from "@/types/Types";
import PlusIcon from "@icons/plus.svg?react";
import MinusIcon from "@icons/minus.svg?react";
import ArrowRightIcon from "@icons/arrow-right.svg?react";

interface CartProps {
  open: boolean;
  onClose: () => void;
}

const Cart = ({ open, onClose }: CartProps) => {
  const { cart, setCart } = useCartContext();

  const { data: images = [] } = useQuery<ProductImageType[]>({
    queryKey: ["productImages", cart.cartItems.map((p) => p.item.id)],
    queryFn: fetchProductsImages,
    enabled: !!cart,
  });

  const imagesMap = images.reduce<Record<string, string>>((acc, img) => {
    if (!acc[img.productId]) acc[img.productId] = img.url;
    return acc;
  }, {});

  const increaseQty = (product: CartItemType) => {
    setCart((prev) => ({
      ...prev,
      cartItems: prev.cartItems.map((p) =>
        p.item.id === product.item.id ? { ...p, quantity: p.quantity + 1 } : p
      ),
    }));
  };

  const decreaseQty = (product: CartItemType) => {
    setCart((prev) => ({
      ...prev,
      cartItems: prev.cartItems
        .map((p) =>
          p.item.id === product.item.id ? { ...p, quantity: p.quantity - 1 } : p
        )
        .filter((p) => p.quantity > 0),
    }));
  };
  return (
    <div
      className={cn(
        "z-10 fixed top-0 right-0 h-full w-1/4 max-w-[500px] bg-primary transition-transform duration-300 ease-in-out border-4 border-l-line rounded-l-2xl flex flex-col justify-between",
        open ? "translate-x-0" : "translate-x-full"
      )}
    >
      <div className="flex flex-col overflow-y-auto">
        <div className="px-4 py-2 w-full bg-primary-bg/40 flex justify-between items-center">
          <div className="flex gap-2 items-center">
            <h3>Your Cart</h3>
            <div className="border-2 rounded-full px-2 border-white text-white">
              {cart.cartItems.reduce((acc, curr) => acc + curr.quantity, 0)}
            </div>
          </div>
          <Button style="dark" className="p-2 w-fit" action={onClose}>
            <CrossIcon />
          </Button>
        </div>

        <div className="flex flex-col gap-2 p-4 overflow-y-auto flex-1">
          {cart.cartItems.map((cartItem) => (
            <div
              className="bg-primary border-b border-line flex py-2 justify-between"
              key={cartItem.item.id}
            >
              <div className="flex gap-2">
                <img className="max-w-24" src={imagesMap[cartItem.item.id]} />
                <div className="flex flex-col justify-between">
                  <p className="!font-semibold !text-lg">
                    {cartItem.item.name}
                  </p>
                  <span className="text-black font-semibold">
                    {cartItem.quantity * cartItem.item.price}€
                  </span>
                </div>
              </div>
              <div className="flex gap-2 items-center">
                <Button
                  style="white"
                  className="p-1 rounded-sm"
                  action={() => decreaseQty(cartItem)}
                >
                  <MinusIcon className="w-3 h-3" />
                </Button>
                <p className="text-white font-semibold text-lg">
                  {cartItem.quantity}
                </p>
                <Button
                  style="white"
                  className="p-1 rounded-sm"
                  action={() => increaseQty(cartItem)}
                >
                  <PlusIcon className="w-3 h-3" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="p-4 w-full self-end">
        <Button style="dark" action={() => ""} className="w-full">
          <span className="flex flex-row items-center justify-center gap-2 text-text">
            <ArrowRightIcon className="w-4 h-4" />

            <p>Continuer</p>
            <p className="text-line-2">|</p>
            <p>
              {cart.cartItems
                .reduce((acc, curr) => acc + curr.quantity * curr.item.price, 0)
                .toFixed(2)}
              €
            </p>
          </span>
        </Button>
      </div>
    </div>
  );
};

export default Cart;
