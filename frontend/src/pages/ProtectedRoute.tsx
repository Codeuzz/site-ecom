import { useAuth } from "@/hooks/useAuth";
import NotFound from "./NotFound/NotFound";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { data: user, isLoading } = useAuth();

  if (isLoading) return <h3>Loading...</h3>;
  if (!user) return <NotFound />;

  return <>{children}</>;
}
