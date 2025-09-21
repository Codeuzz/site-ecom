import type { Categories } from "@/types/Types";
import { createContext, useContext, useState } from "react";
import type { Dispatch, ReactNode } from "react";

interface CategoryContextType {
  currentCategory: Categories;
  setCurrentCategory: Dispatch<Categories>;
}

const CategoryContext = createContext<CategoryContextType | undefined>(
  undefined
);

export const CategoryProvider = ({ children }: { children: ReactNode }) => {
  const [currentCategory, setCurrentCategory] = useState<Categories>("all");

  return (
    <CategoryContext.Provider value={{ currentCategory, setCurrentCategory }}>
      {children}
    </CategoryContext.Provider>
  );
};

export const useCategoryContext = () => {
  const context = useContext(CategoryContext);
  if (!context)
    throw new Error("useCategoryContext must be used within CategoryProvider");
  return context;
};
