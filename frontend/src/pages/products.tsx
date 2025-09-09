import axios from "axios";
import { useEffect, useState } from "react";
import type { ProductsType } from "@customTypes/Types";
import Header from "@components/Header/Header";
import Filter from "@components/Filter/Filter";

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
          <p key={product.id}>
            {product.name} <span>{product.price}</span>
          </p>
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;
