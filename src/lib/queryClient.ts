import { QueryClient } from "@tanstack/react-query";

/**
 * Shared TanStack Query client instance.
 * Sensible defaults only — no business-feature query logic here yet.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 30_000,
      refetchOnWindowFocus: false,
    },
  },
});
