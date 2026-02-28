import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { z } from "zod";

export function useGlucoseLogs() {
  return useQuery({
    queryKey: [api.glucose.list.path],
    queryFn: async () => {
      const res = await fetch(api.glucose.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch glucose logs");
      
      const rawData = await res.json();
      return api.glucose.list.responses[200].parse(rawData);
    },
  });
}

export function useCreateGlucoseLog() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: z.infer<typeof api.glucose.create.input>) => {
      const validated = api.glucose.create.input.parse(data);
      const res = await fetch(api.glucose.create.path, {
        method: api.glucose.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to create glucose log");
      return api.glucose.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.glucose.list.path] });
      queryClient.invalidateQueries({ queryKey: [api.prediction.get.path] });
    },
  });
}
