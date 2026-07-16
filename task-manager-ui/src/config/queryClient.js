import { QueryClient } from "@tanstack/react-query";

/* ════ ▶ REACT QUERY CLIENT ════ */

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 1000 * 30,
    },
  },
});

/* ════ ▶ QUERY KEYS ════ */
/* Centralized so invalidation stays consistent across hooks */

export const QUERY_KEYS = {
  tasks: (filters) => ["tasks", filters],
  me: ["me"],
};
