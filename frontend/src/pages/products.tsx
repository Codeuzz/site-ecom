import axios from "axios";
import type { ProductImageType, ProductsType } from "@customTypes/Types";
import Header from "@components/Header/Header";
import Filter from "@components/Filter/Filter";
import { useQuery } from "@tanstack/react-query";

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
    <div className="flex flex-col items-center">
      <Header
        title="Products"
        subtitle="Explore a variety of product mockups to showcase your designs in a professional and realistic way."
        searchBar="product"
      />
      <div>
        <Filter />
        {products.map((product) => (
          <div key={product.id}>
            <img src={imagesMap[product.id]} alt={product.name} />
            <p>{product.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;
