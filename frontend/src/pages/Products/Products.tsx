import axios from "axios";
import type {
  FilterSelectedType,
  ProductImageType,
  ProductsType,
} from "@customTypes/Types";
import Header from "@components/Header/Header";
import Filter from "@components/Filter/Filter";
import { useQuery } from "@tanstack/react-query";
import "./Products.scss";
import { useMemo, useState } from "react";

const fetchProducts = async () => {
  const res = await axios.get<{ data: ProductsType[] }>(
    "http://localhost:8000/api/products"
  );
  return res.data.data;
};

const fetchProductImages = async () => {
  const res = await axios.get<{ data: ProductImageType[] }>(
    "http://localhost:8000/api/product-images"
  );

  return res.data.data;
};

const ProductsPage = () => {
  const [filterValue, setFilterValue] = useState<FilterSelectedType>("recent");
  const {
    data: products = [],
    isLoading,
    isError,
  } = useQuery<ProductsType[]>({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });
  const { data: images = [] } = useQuery<ProductImageType[]>({
    queryKey: ["product_images"],
    queryFn: fetchProductImages,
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

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading products</div>;

  console.log(images);
  return (
    <div className="flex flex-col items-center gap-12 p-12">
      <Header
        title="Products"
        text="Explore a variety of product mockups to showcase your designs in a professional and realistic way."
        searchBar="products"
        textCentered={true}
      />
      <div className="w-fit flex flex-col gap-4">
        <Filter handleChange={setFilterValue} filterValue={filterValue} />

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3 xs:gap-x-4 xs:gap-y-6 w-fit ">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="flex flex-col gap-2  justify-between aspect-square "
            >
              <img
                src={imagesMap[product.id]}
                alt={product.name}
                loading="lazy"
                className="rounded-xl w-full h-full object-cover aspect-square flex-1 lg:h-[380px] lg:w-auto"
              />
              <div className="flex flex-col  gap-1">
                <p className="">{product.name}</p>
                <p>{product.price}€</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
