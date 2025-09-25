import { fetchProductsWithDetails } from "@/queries/products-queries";
import type { ProductWithCategoryAndImagesType } from "@/types/Types";
import { useQuery } from "@tanstack/react-query";
import DotVerticalIcon from "@icons/dots-vertical.svg?react";

const ProductsTable = () => {
  const { data: products, isLoading } = useQuery<
    ProductWithCategoryAndImagesType[]
  >({
    queryKey: ["productsWithDetails"],
    queryFn: fetchProductsWithDetails,
  });

  if (isLoading) {
    return <p>Loading</p>;
  }

  if (!products) {
    return <p>not found</p>;
  }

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
      <tbody>
        {products.map((product) => (
          <tr>
            <td>
              {product.productImage.length && (
                <img src={product.productImage[0].url} />
              )}
              <p>{product.name}</p>
            </td>
            <td>--</td>
            <td>{product.category.name}</td>
            <td>--</td>
            <td>{product.price}</td>
            <td>
              <button>
                <DotVerticalIcon />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ProductsTable;
