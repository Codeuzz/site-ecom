import api from "@/api/axios";
import type { UserType } from "@/types/Types";

export const fetchUserById = async (id: string): Promise<UserType> => {
  try {
    if (!id) {
      console.log("user ID is necessary");
    }
    const res = await api.get(`/users/${id}`);
    return res.data.data;
  } catch (err: any) {
    const message = err instanceof Error ? err.message : "Unknown error";
    throw new Error(`Error fetching user: ${message}`);
  }
};
