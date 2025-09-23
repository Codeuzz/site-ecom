import type { ProductsType } from "@/types/Types";
import { useParams } from "react-router-dom";
import { fetchProductById } from "@/queries/products-queries";
import { useQuery } from "@tanstack/react-query";

const ProductPage = () => {
  const { id } = useParams();

  if (!id) {
    return <p className="text-red-700">Product {id} not found</p>;
  }

  const { data: product } = useQuery<ProductsType>({
    queryKey: ["product"],
    queryFn: () => fetchProductById(id),
    enabled: !!id,
  });

  if (!product) {
    console.log(product);
    return <h3>Product not found</h3>;
  }

  return <div>{product.name}</div>;
};

export default ProductPage;
