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

const ProductPage = () => {
  const { id } = useParams();
  const { setCart } = useCartContext();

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
        <div className="flex flex-col gap-4 bg-primary-bg p-5 rounded-xl max-w-[600px] w-[600px] flex-1">
          {product.productImage.map((image) => (
            <img
              src={image.url}
              alt={product.name}
              loading="lazy"
              className="w-full h-full"
            />
          ))}
        </div>
        <div className="flex flex-col gap-6 flex-1">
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
