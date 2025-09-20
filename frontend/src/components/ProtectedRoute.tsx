import { useAuth } from "@/hooks/useAuth";
import NotFound from "../pages/NotFound/NotFound";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { data: user, isLoading } = useAuth();

  if (isLoading) return;
  if (!user) return <NotFound />;

  return <>{children}</>;
}
