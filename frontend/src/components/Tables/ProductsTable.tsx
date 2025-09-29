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

  console.log(products[0].productImage[0]);

  console.log(products);
  return (
    <table className="w-full">
      <thead>
        <tr className=" bg-light-gray text-gray-500">
          <th className="flex gap-2 items-center text-start p-2 font-medium">
            <input
              type="checkbox"
              className="w-3.5 h-3.5 hover:cursor-pointer"
            />
            <span>Product</span>
          </th>
          <th className="text-start p-2 font-medium">Sold</th>
          <th className="text-start p-2 font-medium">Category</th>
          <th className="text-start p-2 font-medium">Stock</th>
          <th className="text-start p-2 font-medium">Price</th>
          <th className="text-start p-2 font-medium flex justify-end items-center">
            Action
          </th>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <tr className="border-b border-b-gray-200 font-medium">
            <td className="flex gap-2 items-center px-2 py-1">
              <input
                type="checkbox"
                className="w-3.5 h-3.5 hover:cursor-pointer"
              />
              {product.productImage.length ? (
                <img
                  className="w-10 h-10"
                  src={product.productImage[0].url}
                  alt={product.productImage[0].altText}
                />
              ) : (
                <img className="w-10 h-10" alt={product.name} />
              )}
              <p>{product.name}</p>
            </td>
            <td className="px-2 py-1">--</td>
            <td className="px-2 py-1">{product.category.name}</td>
            <td className="px-2 py-1">--</td>
            <td className="px-2 py-1">{product.price}€</td>
            <td className="px-2 py-1 flex justify-end">
              <button>
                <DotVerticalIcon className="text-gray-500" />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ProductsTable;
