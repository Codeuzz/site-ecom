import { cn } from "@/utils/common";
import Button from "./Button/Button";
import CrossIcon from "@icons/cross.svg?react";
import { useCartContext } from "@/context/CartContext";
import { useQuery } from "@tanstack/react-query";
import { fetchProductsImages } from "@/queries/products-queries";
import type { CartItemType, ProductImageType } from "@/types/Types";
import PlusIcon from "@icons/plus.svg?react";
import MinusIcon from "@icons/minus.svg?react";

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
      cartItems: prev.cartItems.map((p) =>
        p.item.id === product.item.id ? { ...p, quantity: p.quantity - 1 } : p
      ),
    }));
  };
  return (
    <div
      className={cn(
        "z-10 fixed top-0 right-0 h-full w-1/4 bg-primary transition-transform duration-300 ease-in-out border-4 border-l-line rounded-l-2xl p-4 flex flex-col justify-between",
        open ? "translate-x-0" : "translate-x-full"
      )}
    >
      <div className="flex flex-col gap-4">
        <Button style="dark" className="p-2 w-fit self-end" action={onClose}>
          <CrossIcon />
        </Button>
        <div className="flex flex-col gap-2 overflow-y-auto">
          {cart.cartItems.map((cartItem) => (
            <div className="bg-primary border-2 border-white flex gap-2 py-2">
              <img className="max-w-20" src={imagesMap[cartItem.item.id]} />
              <div className="flex flex-col">
                <p className="text-white">{cartItem.item.name}</p>
                <div className="flex gap-1 items-center">
                  <p>Qty:</p>
                  <Button
                    style="white"
                    className="p-0.5 rounded-sm"
                    action={() => decreaseQty(cartItem)}
                  >
                    <MinusIcon className="w-3 h-3" />
                  </Button>
                  <p className="text-white">{cartItem.quantity}</p>
                  <Button
                    style="white"
                    className="p-0.5 rounded-sm"
                    action={() => increaseQty(cartItem)}
                  >
                    <PlusIcon className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-primary-bg rounded-xl p-4">
        <h3>43€</h3>
      </div>
    </div>
  );
};

export default Cart;
