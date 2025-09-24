import {
  type CartType,
  type ProductsType,
  type ProductWithCategoryAndImagesType,
} from "@/types/Types";
import { Link, useParams } from "react-router-dom";
import { fetchProductById } from "@/queries/products-queries";
import { useQuery } from "@tanstack/react-query";
import { useCartContext } from "@/context/CartContext";
import Button from "@/components/Button/Button";
import { useState } from "react";
import ChevronRightIcon from "@icons/chevron-right.svg?react";
import ChevronLeftIcon from "@icons/chevron-left.svg?react";

const ProductPage = () => {
  const { id } = useParams();
  const { setCart } = useCartContext();
  const [imgIndex, setImgIndex] = useState(0);

  if (!id) {
    return <p className="text-red-700">Product {id} not found</p>;
  }

  const { data: product, isLoading } =
    useQuery<ProductWithCategoryAndImagesType>({
      queryKey: ["product"],
      queryFn: () => fetchProductById(id),
      enabled: !!id,
    });

  const addProductToCart = (product: ProductsType) => {
    const baseProduct: ProductsType = {
      id: product.id,
      name: product.name,
      price: product.price,
      categoryId: product.categoryId,
      createdAt: product.createdAt,
    };

    setCart((prev: CartType) => {
      const existing = prev.cartItems.find((p) => p.item.id === product.id);

      let newCartItems;
      if (existing) {
        newCartItems = prev.cartItems.map((p) =>
          p.item.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      } else {
        newCartItems = [...prev.cartItems, { item: baseProduct, quantity: 1 }];
      }

      return { ...prev, cartItems: newCartItems };
    });
  };

  if (!product || !id) {
    console.log(product);
    return <p className="text-red-700">Product {id} not found</p>;
  } else if (isLoading) {
    return <h3>...Loading</h3>;
  }

  const prev = () => {
    console.log(product.productImage.length, imgIndex);
    setImgIndex(
      (imgIndex - 1 + product?.productImage.length) %
        product?.productImage.length
    );
  };
  const next = () => setImgIndex((imgIndex + 1) % product?.productImage.length);
  return (
    <div className="flex flex-col p-10 gap-5">
      <div className="flex gap-2.5 items-center text-text-2">
        <Link to={`/store/${product.category.name}`} className="text-xs">
          {product.category.name}
        </Link>
        <div className="p-0.5 bg-text-2 rounded-full"></div>
        <p className="text-base">{product.name}</p>
      </div>
      <div className="flex flex-col-reverse sm:flex-row gap-16">
        <div className="flex-1 relative max-w-[650px] w-[650px] overflow-x-hidden px-7 py-4 bg-primary-bg rounded-xl">
          <div
            className="flex transition-transform duration-500 rounded-xl w-full"
            style={{ transform: `translateX(-${imgIndex * 100}%)` }}
          >
            {product.productImage.map((image) => (
              <img
                key={image.id}
                src={image.url}
                alt={image.alt}
                className=" flex-shrink-0 w-full"
              />
            ))}
          </div>
          {product.productImage.length > 1 && (
            <>
              <Button
                style="white"
                action={prev}
                className="absolute left-0 top-1/2 -translate-y-1/2 py-1.5 px-1 rounded-full"
              >
                <ChevronLeftIcon />
              </Button>
              <Button
                style="white"
                action={next}
                className="absolute right-0 top-1/2 -translate-y-1/2 py-1.5 px-1 rounded-full"
              >
                <ChevronRightIcon />
              </Button>
            </>
          )}
        </div>

        <div className="flex flex-col gap-6 ">
          <h2>{product.name}</h2>
          <h3>{product.category.name}</h3>
          <p className="text-base text-primary">{product.price}€</p>
          <Button
            style="white"
            className="w-fit px-5"
            action={() => addProductToCart(product)}
          >
            Add to cart
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
