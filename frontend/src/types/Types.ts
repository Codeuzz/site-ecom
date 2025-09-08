export type ProductsType = {
  id: string;
  name: string;
  price: number;
  categoryId: string;
  createdAt: string;
};

export type SearchSelectedType = "all" | "product" | "apparel" | "device";
