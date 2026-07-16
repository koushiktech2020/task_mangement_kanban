import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { authService } from "@/services/authService";
import { useAuthStore, selectIsAuthenticated } from "@/store/authStore";
import { ROUTE_PATHS } from "@/constants/routePaths";

/* ════ ▶ USE AUTH ════ */
/* Wires the auth API to the auth store + navigation + toasts, so pages
   stay thin (just call login/register and read isLoading/error). */

export const useAuth = () => {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore(selectIsAuthenticated);

  const loginMutation = useMutation({
    mutationFn: authService.login,
    onSuccess: ({ user, token }) => {
      setAuth(user, token);
      toast.success(`Welcome back, ${user.name.split(" ")[0]}`);
      navigate(ROUTE_PATHS.BOARD, { replace: true });
    },
  });

  const registerMutation = useMutation({
    mutationFn: authService.register,
    onSuccess: ({ user, token }) => {
      setAuth(user, token);
      toast.success(`Welcome, ${user.name.split(" ")[0]}`);
      navigate(ROUTE_PATHS.BOARD, { replace: true });
    },
  });

  const handleLogout = () => {
    logout();
    toast.success("Signed out");
    navigate(ROUTE_PATHS.LOGIN, { replace: true });
  };

  return {
    user,
    isAuthenticated,
    login: loginMutation.mutate,
    isLoggingIn: loginMutation.isPending,
    loginError: loginMutation.error?.message,
    register: registerMutation.mutate,
    isRegistering: registerMutation.isPending,
    registerError: registerMutation.error?.message,
    logout: handleLogout,
  };
};
