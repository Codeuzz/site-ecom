import axios from "axios";
import { useEffect, useState } from "react";
import type { ProductsType } from "../types/products-type";

const ProductsPage = () => {
  const [products, setProducts] = useState<ProductsType[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/products");
        setProducts(response.data.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);
  console.log(products);
  return (
    <>
      <div>
        {products.map((product) => (
          <li key={product.id}>
            {product.name} <span>{product.price}</span>
          </li>
        ))}
      </div>
    </>
  );
};

export default ProductsPage;
