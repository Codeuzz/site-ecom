import type { ProductWithCategoryAndImagesType } from "@/types/Types";
import DotVerticalIcon from "@icons/dots-vertical.svg?react";
import { useProductsContext } from "@/context/ProductsContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import UpdateProductModal from "@/modals/UpdateProductModal";

interface ProductsTableProps {
  products: ProductWithCategoryAndImagesType[];
  isLoading: boolean;
  sortBy: "category" | "price" | "sold" | null;
  selectedProducts: string[];
  setSelectedProducts: React.Dispatch<React.SetStateAction<string[]>>;
  setConfirmDeleteOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const ProductsTable = ({
  products,
  isLoading,
  sortBy,
  selectedProducts,
  setSelectedProducts,
  setConfirmDeleteOpen,
}: ProductsTableProps) => {
  const { searchTerm } = useProductsContext();

  const [isUpdateModalOpen, setUpdateModalOpen] = useState<{
    productId: string;
    open: boolean;
  }>({ productId: "", open: false });

  const [isActionOpen, setActionOpen] = useState<{
    open: boolean;
    id: string;
  } | null>(null);
  const navigate = useNavigate();

  const handleCheck = (id: string) => {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((pid) => pid !== id) : [...prev, id]
    );
  };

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

  const allSelected = filteredProducts.every((p) =>
    selectedProducts.includes(p.id)
  );

  const actionOptions: { name: string; action: (id: string) => void }[] = [
    { name: "details", action: (id) => navigate(`/product/${id}`) },
    {
      name: "update",
      action: (id) => setUpdateModalOpen({ productId: id, open: true }),
    },
    {
      name: "delete",
      action: (id) => {
        setSelectedProducts([id]);
        setConfirmDeleteOpen(true);
      },
    },
  ];

  return (
    <>
      <table className="w-full">
        <thead>
          <tr className=" bg-light-gray text-gray-500">
            <th className="flex gap-2 items-center text-start p-2 font-medium">
              <input
                type="checkbox"
                className="w-4 h-4 hover:cursor-pointer"
                onChange={() => {
                  if (allSelected) {
                    setSelectedProducts([]);
                  } else {
                    setSelectedProducts(filteredProducts.map((p) => p.id));
                  }
                }}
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
              className="border-b border-b-gray-200 font-medium hover:bg-gray-100"
              onClick={() => handleCheck(product.id)}
              key={product.id}
            >
              <td className="flex gap-2 items-center px-2 py-1">
                <input
                  type="checkbox"
                  checked={selectedProducts.includes(product.id)}
                  onChange={() => handleCheck(product.id)}
                  className="w-4 h-4 hover:cursor-pointer"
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
              <td className="px-2 py-1 flex justify-end relative">
                <button
                  onClick={() =>
                    isActionOpen?.id === product.id
                      ? setActionOpen(null)
                      : setActionOpen({ open: true, id: product.id })
                  }
                >
                  <DotVerticalIcon className="text-gray-500" />
                </button>
                {isActionOpen?.open && isActionOpen.id === product.id && (
                  <div className="rounded-lg absolute flex flex-col items-start top-5 right-8 shadow-xl bg-gray-50 border border-gray-200 z-10">
                    {actionOptions.map((action) => (
                      <button
                        key={action.name}
                        className="px-3 py-2 hover:bg-gray-100 text-start w-full font-medium rounded-lg capitalize"
                        onClick={() => action.action(product.id)}
                      >
                        {action.name}
                      </button>
                    ))}
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <UpdateProductModal
        open={isUpdateModalOpen?.open}
        onClose={() =>
          setUpdateModalOpen((prev) => ({
            ...prev,
            open: false,
          }))
        }
        productId={isUpdateModalOpen.productId}
      />
    </>
  );
};

export default ProductsTable;
