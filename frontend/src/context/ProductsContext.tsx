import type { Categories } from "@/types/Types";
import { createContext, useContext, useState } from "react";
import type { Dispatch, ReactNode } from "react";
import { useCategoryContext } from "./CategoryContext";

interface ProductsContextType {
  searchTerm: string;
  setSearchTerm: Dispatch<string>;
  currentCategory: Categories;
}

const ProductsContext = createContext<ProductsContextType | undefined>(
  undefined
);

export const ProductsProvider = ({ children }: { children: ReactNode }) => {
  const { currentCategory } = useCategoryContext();
  const [searchTerm, setSearchTerm] = useState<string>("");

  return (
    <ProductsContext.Provider
      value={{ currentCategory, searchTerm, setSearchTerm }}
    >
      {children}
    </ProductsContext.Provider>
  );
};

export const useProductsContext = () => {
  const context = useContext(ProductsContext);
  if (!context)
    throw new Error("useProductsContext must be used within ProductsProvider");
  return context;
};
