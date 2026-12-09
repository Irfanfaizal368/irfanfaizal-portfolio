
import { queryOptions, useQuery, useQueryClient } from "@tanstack/react-query";
import { createContext, useContext, useMemo, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { currentUrl } from "@/lib/authReturnTo";

export const authQuery = queryOptions({
  queryKey: ["auth", "me"],
  queryFn: async () => {
    const { data, error } = await supabase.auth.getUser();

    if (error) {
      if (
        error.status === 401 ||
        error.status === 403 ||
        error.name === "AuthSessionMissingError"
      ) {
        return { user: null, error: null };
      }
      throw error;
    }

    const user = data.user;

    return {
      user: user
        ? {
            id: user.id,
            email: user.email,
            role: user.app_metadata?.role || "user",
          }
        : null,
      error: null,
    };
  },
  staleTime: Infinity,
  retry: false,
});

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const queryClient = useQueryClient();
  const { data, error, isPending } = useQuery(authQuery);

 useEffect(() => {
  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange(() => {
    Promise.resolve().then(() => {
      queryClient.invalidateQueries({ queryKey: ["auth", "me"] });
    });
  });

  return () => subscription.unsubscribe();
}, [queryClient]);

  const value = useMemo(
    () => ({
      user: data?.user ?? null,
      isAuthenticated: !!data?.user,
      isLoadingAuth: isPending,
      authError: data?.error ?? (error
        ? { type: "unknown", message: error.message ?? "Failed to load session" }
        : null),
      refresh: () =>
        queryClient.fetchQuery({ ...authQuery, staleTime: 0 }),
      logout: async () => {
        await supabase.auth.signOut();
        queryClient.setQueryData(authQuery.queryKey, {
          user: null,
          error: null,
        });
        window.location.assign("/login");
      },
      navigateToLogin: () => {
        const returnTo = encodeURIComponent(currentUrl());
        window.location.assign(`/login?returnTo=${returnTo}`);
      },
    }),
    [data, error, isPending, queryClient],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}
