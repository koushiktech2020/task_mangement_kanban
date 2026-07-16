import { create } from "zustand";
import { persist } from "zustand/middleware";

/* ════ ▶ AUTH STORE ════ */
/* Holds the logged-in user + JWT. Persisted to localStorage so a page
   refresh doesn't sign the person out — the axios interceptor reads
   the token straight from here on every request. */

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,

      setAuth: (user, token) => set({ user, token }),

      updateUser: (user) => set({ user }),

      logout: () => set({ user: null, token: null }),
    }),
    {
      name: "taskboard-auth",
      partialize: (state) => ({ user: state.user, token: state.token }),
    }
  )
);

export const selectIsAuthenticated = (state) => Boolean(state.token);
