import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function usePrediction() {
  return useQuery({
    queryKey: [api.prediction.get.path],
    queryFn: async () => {
      const res = await fetch(api.prediction.get.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch predictions");
      return api.prediction.get.responses[200].parse(await res.json());
    },
    refetchInterval: 5 * 60 * 1000, // Refresh every 5 minutes
  });
}
