import axios from "axios";
import type { ProductImageType, ProductsType } from "@customTypes/Types";
import Header from "@components/Header/Header";
import Filter from "@components/Filter/Filter";
import { useQuery } from "@tanstack/react-query";
import "./Products.scss";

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

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading products</div>;

  console.log(images);
  return (
    <div className="flex flex-col items-center gap-4">
      <Header
        title="Products"
        subtitle="Explore a variety of product mockups to showcase your designs in a professional and realistic way."
        searchBar="product"
        textCentered={true}
      />
      <div className="w-fit">
        <Filter />

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3 xs:gap-x-4 xs:gap-y-6 w-fit ">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex flex-col gap-2  justify-between aspect-square "
            >
              <img
                src={imagesMap[product.id]}
                alt={product.name}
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
