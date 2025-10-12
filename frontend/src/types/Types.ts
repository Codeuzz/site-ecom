export type ProductsType = {
  id: string;
  name: string;
  price: number;
  categoryId: string;
  createdAt: string;
};

export type ProductWithCategoryAndImagesType = {
  id: string;
  name: string;
  price: number;
  categoryId: string;
  createdAt: string;
  category: CategoryType;
  productImage: ProductImageType[];
};

export type ProductImageType = {
  id: string;
  productId: string;
  url: string;
  altText?: string;
  createdAt: string;
};

export type Categories = "all" | "products" | "apparels" | "devices";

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

export type CategoryType = {
  id: string;
  name: Categories;
};

export type CartType = {
  cartItems: CartItemType[];
};

export type CartItemType = {
  item: ProductsType;
  quantity: number;
};

export type ImagePayloadType = {
  productId: string;
  url: string;
  altText?: string;
};

export type OrderStatusEnum =
  | "pending"
  | "paid"
  | "shipped"
  | "completed"
  | "cancelled";

export type OrderType = {
  id: string;
  orderNumber: number;
  guestKey: string;
  total: number;
  status: OrderStatusEnum;
  shippingAddress: string;
  email: string;
  updatedAt: string;
  created_at: Date;
};

export type OrderItemType = {
  id: string;
  imageUrl: string;
  name: string;
  price: number;
  orderId: string;
  productId: string;
  quantity: number;
  created_at: Date;
};

export type OrderTypeWithItems = {
  id: string;
  orderNumber: number;
  guestKey: string;
  total: number;
  status: OrderStatusEnum;
  shippingAddress: string;
  email: string;
  updatedAt: string;
  created_at: Date;
  orderItems: OrderItemType[];
};
