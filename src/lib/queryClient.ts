import { QueryClient } from '@tanstack/react-query';

// Single shared React Query client for the app. Tuned for a mobile marketplace:
// data stays fresh for a short window, retries are limited so failures surface
// quickly rather than hanging behind the network.
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});
