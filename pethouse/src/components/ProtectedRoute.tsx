import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { ROUTES } from "@/constants/routes";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
          <p className="text-body-md text-on-surface-variant">Memuat...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to={`${ROUTES.login}?mode=login&redirect=${encodeURIComponent(location.pathname)}`} replace />;
  }

  return <>{children}</>;
}
