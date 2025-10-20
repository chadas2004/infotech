import { useQuery } from "@tanstack/react-query";

export function useAuth() {
  const { data: status, isLoading } = useQuery<{ authenticated: boolean; user?: { id: string; username: string } }>({
    queryKey: ["/api/admin/status"],
    retry: false,
  });

  return {
    user: status?.user,
    isLoading,
    isAuthenticated: status?.authenticated ?? false,
  };
}
