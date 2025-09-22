import { cn } from "@/utils/common";
import Button from "./Button/Button";
import CrossIcon from "@icons/cross.svg?react";
import { useCartContext } from "@/context/CartContext";
import { useQuery } from "@tanstack/react-query";
import { fetchProductsImages } from "@/queries/products-queries";
import type { ProductImageType } from "@/types/Types";

interface CartProps {
  open: boolean;
  onClose: () => void;
}

const Cart = ({ open, onClose }: CartProps) => {
  const { cart } = useCartContext();

  const { data: images = [] } = useQuery<ProductImageType[]>({
    queryKey: ["productImages", cart],
    queryFn: fetchProductsImages,
    enabled: !!cart,
  });

  const imagesMap = images.reduce<Record<string, string>>((acc, img) => {
    if (!acc[img.productId]) acc[img.productId] = img.url;
    return acc;
  }, {});
  return (
    <div
      className={cn(
        "z-10 fixed top-0 right-0 h-full w-1/3 bg-primary transition-transform duration-300 ease-in-out border-4 border-l-line rounded-l-2xl p-4",
        open ? "translate-x-0" : "translate-x-full"
      )}
    >
      <Button style="dark" className="p-2" action={onClose}>
        <CrossIcon />
      </Button>
      <div className="flex flex-col gap-2 overflow-y-auto">
        {cart.map((item) => (
          <div className="bg-primary border-2 border-white flex gap-2 items-center">
            <img className="max-w-20" src={imagesMap[item.id]} />
            <p className="text-white">{item.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cart;
