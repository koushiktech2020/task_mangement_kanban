import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore, selectIsAuthenticated } from "@/store/authStore";
import { ROUTE_PATHS } from "@/constants/routePaths";

/* ════ ▶ PUBLIC-ONLY ROUTE ════ */
/* Guards /login and /register — an already-signed-in person shouldn't
   land back on the login form, so send them straight to the board. */

const PublicOnlyRoute = () => {
  const isAuthenticated = useAuthStore(selectIsAuthenticated);

  if (isAuthenticated) {
    return <Navigate to={ROUTE_PATHS.BOARD} replace />;
  }

  return <Outlet />;
};

export default PublicOnlyRoute;
