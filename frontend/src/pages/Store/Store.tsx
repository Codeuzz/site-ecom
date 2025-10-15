import type {
  CategoryType,
  FilterSelectedType,
  ProductImageType,
  ProductsType,
} from "@customTypes/Types";
import Header from "@components/Header/Header";
import Filter from "@components/Filter/Filter";
import { useQuery } from "@tanstack/react-query";
import "./Store.scss";
import { useEffect, useMemo, useState } from "react";
import api from "@/api/axios";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { useProductsContext } from "@/context/ProductsContext";
import { fetchProductsImages } from "@/queries/products-queries";
import Pagination from "../../components/Pagination";

const Store = () => {
  const { categoryName } = useParams();
  const [filterValue, setFilterValue] = useState<FilterSelectedType>("recent");
  const { searchTerm } = useProductsContext();
  const [searchParams, setSearchParams] = useSearchParams();

  const currentPage = parseInt(searchParams.get("page") || "1", 10);
  useEffect(() => {
    setSearchParams({ page: "1" });
  }, [categoryName]);

  const handlePageChange = (page: number) => {
    setSearchParams({ page: page.toString() });
  };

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
      if (categoryName === "all") return res.data.data;
      return res.data.data.filter((item) => item.categoryId === category!.id);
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

  const totalPages = Math.ceil(searchedProducts.length / 9);

  const paginatedProducts = useMemo(
    () => searchedProducts.slice((currentPage - 1) * 9, currentPage * 9),
    [searchedProducts, currentPage]
  );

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
        text={
          categoryName === "products"
            ? "Find a wide range of quality products, from daily essentials to unique items you’ll love."
            : categoryName === "devices"
            ? "Explore the latest devices and gadgets designed to fit your needs and lifestyle."
            : categoryName === "apparels"
            ? "Shop versatile apparel for every occasion, combining comfort, style, and quality."
            : ""
        }
        searchBar={true}
        textCentered={true}
      />
      <div className="w-fit flex flex-col gap-4">
        <Filter handleChange={setFilterValue} filterValue={filterValue} />

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3 xs:gap-x-4 xs:gap-y-6 w-fit ">
          {paginatedProducts.map((product) => (
            <article key={product.id}>
              <Link
                to={`/product/${product.id}`}
                className="flex flex-col gap-2  justify-between aspect-square max-w-70"
              >
                <img
                  src={imagesMap[product.id]}
                  alt={product.name}
                  loading="lazy"
                  className="rounded-xl w-full h-full object-cover aspect-square flex-1"
                />
                <div className="flex flex-col  gap-1">
                  <p className="text-white">{product.name}</p>
                  <p className="text-text-2">{product.price}€</p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default Store;
