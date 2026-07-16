import { Navigate, Route, Routes } from "react-router-dom";
import { ROUTE_PATHS } from "@/constants/routePaths";
import { useAuthStore, selectIsAuthenticated } from "@/store/authStore";
import MainLayout from "@/components/layout/MainLayout";
import ProtectedRoute from "@/components/layout/ProtectedRoute";
import PublicOnlyRoute from "@/components/layout/PublicOnlyRoute";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import Board from "@/pages/Board";
import NotFound from "@/pages/NotFound";

/* ════ ▶ APP ROUTER ════ */

const HomeRedirect = () => {
  const isAuthenticated = useAuthStore(selectIsAuthenticated);
  return <Navigate to={isAuthenticated ? ROUTE_PATHS.BOARD : ROUTE_PATHS.LOGIN} replace />;
};

export const AppRouter = () => {
  return (
    <Routes>
      <Route path={ROUTE_PATHS.HOME} element={<HomeRedirect />} />

      <Route element={<PublicOnlyRoute />}>
        <Route path={ROUTE_PATHS.LOGIN} element={<Login />} />
        <Route path={ROUTE_PATHS.REGISTER} element={<Register />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path={ROUTE_PATHS.BOARD} element={<Board />} />
        </Route>
      </Route>

      <Route path={ROUTE_PATHS.NOT_FOUND} element={<NotFound />} />
    </Routes>
  );
};
