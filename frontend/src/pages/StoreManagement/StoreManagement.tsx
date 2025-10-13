import Button from "@/components/Button/Button";
import ProductsTable from "@/components/Tables/ProductsTable";
import SearchIcon from "@icons/search.svg?react";
import PlusIcon from "@icons/plus.svg?react";
import SortIcon from "@icons/sort.svg?react";
import TrashIcon from "@icons/trash.svg?react";
import AdminSideBar from "@/components/AdminSideBar";
import type { ProductWithCategoryAndImagesType } from "@/types/Types";
import { fetchProductsWithDetails } from "@/queries/products-queries";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useProductsContext } from "@/context/ProductsContext";
import { useEffect, useState } from "react";
import { cn } from "@/utils/common";
import AddProductModal from "@/modals/AddProductModal";
import ConfirmDeleteModal from "@/modals/ConfirmDeleteModal";

const StoreManagementPage = () => {
  const { searchTerm, setSearchTerm } = useProductsContext();
  const [sortBy, setSortBy] = useState<"category" | "price" | "sold" | null>(
    null
  );
  const [isFilterOpen, setFilterOpen] = useState<boolean>(false);
  const [isAddProductOpen, setAddProductOpen] = useState<boolean>(false);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [isConfirmDeleteOpen, setConfirmDeleteOpen] = useState<boolean>(false);

  const queryClient = useQueryClient();

  const { data: products, isLoading } = useQuery<
    ProductWithCategoryAndImagesType[]
  >({
    queryKey: ["productsWithDetails"],
    queryFn: fetchProductsWithDetails,
  });

  useEffect(() => {
    return () => setSearchTerm("");
  }, []);

  const sortOptions: ("category" | "price" | "sold" | null)[] = [
    "sold",
    "category",
    "price",
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex gap-2 relative h-screen">
        <AdminSideBar />
        <div className="flex-1"></div>
      </div>
    );
  } else if (!products) {
    return (
      <div className="min-h-screen bg-gray-50 flex gap-2 relative h-screen">
        <AdminSideBar />
        <div className="flex-1">
          <p className="text-red-500">Products not found</p>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-gray-50 flex gap-2 relative h-screen">
      <AdminSideBar />
      <div className="flex flex-col gap-4 p-4 flex-1 overflow-y-auto">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold text-black! text-lg!">
            Store Management
          </h3>
          <div className="flex gap-2 items-center">
            <Button action={() => setAddProductOpen(true)} style="blue">
              <PlusIcon className="w-4 h-4 font-semibold" />
              <span className="font-medium">New Product</span>
            </Button>
            <Button
              action={() => setAddProductOpen(true)}
              style="transparent"
              className="p-2 border-light-gray!"
            >
              <SearchIcon className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <div className="border border-gray-200 rounded-2xl shadow-md">
          <div className="p-4 flex justify-between">
            <div className="flex items-center gap-2 bg-light-gray px-2 py-1 rounded-xl">
              <SearchIcon className="w-4.5 h-4.5 text-gray-500" />
              <input
                type="text"
                placeholder="Search anything"
                className="focus:outline-0"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div>
              <div className="relative flex gap-4 items-center">
                {selectedProducts.length > 0 && (
                  <Button
                    style="transparent"
                    className="border-none! p-0"
                    action={() => setConfirmDeleteOpen(true)}
                  >
                    <TrashIcon className="text-red-500" />
                  </Button>
                )}
                <Button
                  style="light"
                  action={() => setFilterOpen(!isFilterOpen)}
                >
                  <span>Sort</span>
                  <SortIcon className="w-4 h-4" />
                </Button>
                {isFilterOpen && (
                  <div className="rounded-lg absolute flex flex-col items-start top-9 right-2 shadow-md bg-gray-50 border border-gray-200 z-10">
                    {sortOptions.map((sortChoice) => (
                      <button
                        key={sortChoice}
                        disabled={sortChoice === "sold"}
                        onClick={() => {
                          setSortBy(sortChoice);
                          setFilterOpen(false);
                        }}
                        className={cn(
                          "py-2 px-3 hover:bg-gray-100 text-start w-full font-medium rounded-lg capitalize",
                          sortBy === sortChoice && "bg-light-gray",
                          sortChoice === "sold" &&
                            "hover:cursor-not-allowed! hover:bg-gray-50"
                        )}
                      >
                        {sortChoice}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
          <ProductsTable
            sortBy={sortBy}
            products={products}
            isLoading={isLoading}
            selectedProducts={selectedProducts}
            setSelectedProducts={setSelectedProducts}
            setConfirmDeleteOpen={setConfirmDeleteOpen}
          />
        </div>
      </div>
      <AddProductModal
        open={isAddProductOpen}
        onClose={() => setAddProductOpen(false)}
      />
      <ConfirmDeleteModal
        selectedProducts={selectedProducts}
        open={isConfirmDeleteOpen}
        onClose={() => {
          queryClient.invalidateQueries({ queryKey: ["products"] });
          setConfirmDeleteOpen(false);
        }}
        resetSelected={() => setSelectedProducts([])}
      />
    </div>
  );
};

export default StoreManagementPage;
