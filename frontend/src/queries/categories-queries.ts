import api from "@/api/axios";
import type { CategoryType } from "@/types/Types";

export const fetchCategories = async (): Promise<CategoryType[]> => {
  try {
    const res = await api.get<{ data: CategoryType[] }>(`/categories`);

    return res.data.data;
  } catch (err: any) {
    const message = err instanceof Error ? err.message : "Unknown error";
    throw new Error(`Error fetching categories: ${message}`);
  }
};
