import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getModelRecommendations } from "@/api";
import type { ModelRecommendation } from "@/api";

export function useFeaturedModels(discover: boolean) {
  return useQuery<ModelRecommendation[], Error>({
    placeholderData: keepPreviousData,
    retry: false,
    refetchOnReconnect: false,
    queryKey: ["modelRecommendations", discover],
    queryFn: () => getModelRecommendations(discover),
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
}
