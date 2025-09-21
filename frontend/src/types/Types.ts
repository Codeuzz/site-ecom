export type ProductsType = {
  id: string;
  name: string;
  price: number;
  categoryId: string;
  createdAt: string;
};

export type ProductImageType = {
  id: string;
  productId: string;
  url: string;
  alt?: string;
  createdAt: string;
};

export type SearchSelectedType = "all" | "products" | "apparels" | "devices";

export type FilterSelectedType =
  | "recent"
  | "popular"
  | "high-to-low"
  | "low-to-high";

export type UserType = {
  id: string;
  firstname: string;
  lastname: string;
  email: string;
};
