import Button from "@/components/Button/Button";
import { useCartContext } from "@/context/CartContext";
import { fetchProductsImages } from "@/queries/products-queries";
import type { ProductImageType } from "@/types/Types";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";

const CheckoutPage = () => {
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

  const total = cart.cartItems.reduce(
    (acc, cur) => acc + cur.quantity * cur.item.price,
    0
  );

  return (
    <div className="flex flex-col lg:flex-row min-h-screen">
      <div className="flex-1 bg-white/5 border-r-2 border-r-line-2 flex flex-col gap-10 px-10 py-5 items-center">
        <h2 className="self-start">Checkout</h2>
        <form className="flex flex-col justify-center gap-4 w-80">
          <h3 className="text-lg!">Shipping information</h3>

          <div className="flex flex-col justify-center gap-7">
            <label className="flex flex-col gap-1">
              <span className="text-white font-semibold">Email</span>
              <input
                type="text"
                placeholder="email"
                className="border border-line-2 rounded-lg focus:outline-none p-2 placeholder:text-text-2 text-text-2"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-white font-semibold">Shipping address</span>
              <textarea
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
        <Button style="blue" className="py-3 text-xl!" action={() => ""}>
          Pay Now
        </Button>
      </div>
    </div>
  );
};

export default CheckoutPage;

// onSuccess clear cart, thank customer and send link + email with link to track status
