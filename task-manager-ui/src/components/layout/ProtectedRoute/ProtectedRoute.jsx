import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore, selectIsAuthenticated } from "@/store/authStore";
import { ROUTE_PATHS } from "@/constants/routePaths";

/* ════ ▶ PROTECTED ROUTE ════ */
/* Guards board (and any future authenticated) routes. Unauthenticated
   visitors are bounced to /login, remembering where they were headed
   so login can send them back after success. */

const ProtectedRoute = () => {
  const isAuthenticated = useAuthStore(selectIsAuthenticated);
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to={ROUTE_PATHS.LOGIN} state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
