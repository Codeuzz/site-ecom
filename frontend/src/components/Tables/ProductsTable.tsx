import { fetchProductsWithDetails } from "@/queries/products-queries";
import type { ProductWithCategoryAndImagesType } from "@/types/Types";
import { useQuery } from "@tanstack/react-query";

const ProductsTable = () => {
  const { data: products } = useQuery<ProductWithCategoryAndImagesType[]>({
    queryKey: ["productsWithDetails"],
    queryFn: fetchProductsWithDetails,
  });

  console.log(products);
  return (
    <table>
      <thead>
        <tr>
          <th>Product</th>
          <th>Sold</th>
          <th>Category</th>
          <th>Stock</th>
          <th>Price</th>
          <th>Action</th>
        </tr>
      </thead>
    </table>
  );
};

export default ProductsTable;
