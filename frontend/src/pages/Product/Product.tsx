import {
  type CartType,
  type ProductImageType,
  type ProductsType,
} from "@/types/Types";
import { useParams } from "react-router-dom";
import {
  fetchImagesByProductId,
  fetchProductById,
} from "@/queries/products-queries";
import { useQuery } from "@tanstack/react-query";
import { useCartContext } from "@/context/CartContext";

const ProductPage = () => {
  const { id } = useParams();
  const { setCart } = useCartContext();

  if (!id) {
    return <p className="text-red-700">Product {id} not found</p>;
  }

  const addProductToCart = (product: ProductsType) => {
    setCart((prev: CartType) => {
      const existing = prev.cartItems.find((p) => p.item.id === product.id);

      let newCartItems;
      if (existing) {
        newCartItems = prev.cartItems.map((p) =>
          p.item.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      } else {
        newCartItems = [...prev.cartItems, { item: product, quantity: 1 }];
      }

      return { ...prev, cartItems: newCartItems };
    });
  };

  const { data: product } = useQuery<ProductsType>({
    queryKey: ["product"],
    queryFn: () => fetchProductById(id),
    enabled: !!id,
  });

  const { data: images } = useQuery<ProductImageType[]>({
    queryKey: ["productImages"],
    queryFn: () => fetchImagesByProductId(id),
    enabled: !!id,
  });

  if (!product || !id) {
    console.log(product);
    return <p className="text-red-700">Product {id} not found</p>;
  }

  return <div>{product.name}</div>;
};

export default ProductPage;
