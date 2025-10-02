import type { ProductWithCategoryAndImagesType } from "@/types/Types";
import DotVerticalIcon from "@icons/dots-vertical.svg?react";
import { useProductsContext } from "@/context/ProductsContext";

interface ProductsTableProps {
  products: ProductWithCategoryAndImagesType[];
  isLoading: boolean;
  sortBy: "category" | "price" | "sold" | null;
}

const ProductsTable = ({ products, isLoading, sortBy }: ProductsTableProps) => {
  const { searchTerm } = useProductsContext();

  if (isLoading) {
    return <p>Loading</p>;
  }

  let sortedProducts = [...products];

  if (sortBy === "category") {
    sortedProducts.sort((a, b) =>
      a.category.name.localeCompare(b.category.name)
    );
  } else if (sortBy === "price") {
    sortedProducts.sort((a, b) => a.price - b.price);
  }
  // else if (sortBy === "sold") {
  //   sortedProducts.sort((a, b) => b.sold - a.sold);
  // }

  const searchedProducts = sortedProducts.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const filteredProducts =
    searchTerm.length > 0 ? searchedProducts : sortedProducts;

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
        {filteredProducts.map((product) => (
          <tr
            className="border-b border-b-gray-200 font-medium"
            key={product.id}
          >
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
