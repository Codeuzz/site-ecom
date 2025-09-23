import type {
  CartType,
  CategoryType,
  FilterSelectedType,
  ProductImageType,
  ProductsType,
} from "@customTypes/Types";
import Header from "@components/Header/Header";
import Filter from "@components/Filter/Filter";
import { useQuery } from "@tanstack/react-query";
import "./Store.scss";
import { useMemo, useState } from "react";
import api from "@/api/axios";
import { Link, useParams } from "react-router-dom";
import { useProductsContext } from "@/context/ProductsContext";
import { useCartContext } from "@/context/CartContext";
import Button from "../Button/Button";
import { fetchProductsImages } from "@/queries/products-queries";

const Store = () => {
  const { categoryName } = useParams();
  const [filterValue, setFilterValue] = useState<FilterSelectedType>("recent");
  const { searchTerm } = useProductsContext();
  const { setCart } = useCartContext();

  const { data: category } = useQuery<CategoryType | null>({
    queryKey: ["categories", categoryName],
    queryFn: () =>
      categoryName === "all"
        ? null
        : api
            .get("/categories")
            .then((res) =>
              res.data.data.find(
                (cat: CategoryType) => cat.name === categoryName
              )
            ),
    enabled: !!categoryName,
  });

  const {
    data: products = [],
    isLoading,
    isError,
  } = useQuery<ProductsType[]>({
    queryKey: ["products", category?.id],
    queryFn: async () => {
      const res = await api.get<{ data: ProductsType[] }>("/products");
      if (categoryName === "all") {
        return res.data.data;
      }
      return res.data.data.filter(
        (item: ProductsType) => item.categoryId === category!.id
      );
    },
  });

  const { data: images = [] } = useQuery<ProductImageType[]>({
    queryKey: ["product_images", products],
    queryFn: fetchProductsImages,
  });

  const imagesMap = images.reduce<Record<string, string>>((acc, img) => {
    if (!acc[img.productId]) acc[img.productId] = img.url;
    return acc;
  }, {});

  const filteredProducts = useMemo(() => {
    if (!products) return [];

    const sorted = [...products];

    switch (filterValue) {
      case "recent":
        sorted.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case "low-to-high":
        sorted.sort((a, b) => Number(a.price) - Number(b.price));
        break;
      case "high-to-low":
        sorted.sort((a, b) => Number(b.price) - Number(a.price));
        break;
    }

    return sorted;
  }, [products, filterValue]);

  const searchedProducts = filteredProducts.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

  if (isLoading) return <h3>Loading...</h3>;
  if (isError) return <h3>Error loading products</h3>;

  return (
    <div className="flex flex-col items-center gap-12 p-12">
      <Header
        title={
          category
            ? category.name.charAt(0).toUpperCase() + category.name.slice(1)
            : "All Assets"
        }
        text="Explore a variety of product mockups to showcase your designs in a professional and realistic way."
        searchBar={true}
        textCentered={true}
      />
      <div className="w-fit flex flex-col gap-4">
        <Filter handleChange={setFilterValue} filterValue={filterValue} />

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3 xs:gap-x-4 xs:gap-y-6 w-fit ">
          {searchedProducts.map((product) => (
            <Link
              to={`/product/${product.id}`}
              key={product.id}
              className="flex flex-col gap-2  justify-between aspect-square max-w-70"
            >
              <img
                src={imagesMap[product.id]}
                alt={product.name}
                loading="lazy"
                className="rounded-xl w-full h-full object-cover aspect-square flex-1"
              />
              <div className="flex flex-col  gap-1 text-text-2">
                <p>{product.name}</p>
                <p>{product.price}€</p>
                <Button style="white" action={() => addProductToCart(product)}>
                  +
                </Button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Store;
