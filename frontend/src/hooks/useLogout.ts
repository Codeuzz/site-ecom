import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/api/axios";
import { useNavigate } from "react-router-dom";

export function useLogout() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: () => api.get("/auth/logout", { withCredentials: true }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["auth"] });
      navigate("/sign-in");
    },
  });
}
