import { queryOptions, useQuery } from "@tanstack/react-query";
import { getModelCapabilities } from "@/api";

export function modelCapabilitiesQuery(modelName: string | undefined) {
  return queryOptions({
    queryKey: ["modelCapabilities", modelName],
    queryFn: () => {
      return getModelCapabilities(modelName!);
    },
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    gcTime: 60 * 60 * 1000, // Keep in cache for 1 hour
    staleTime: 60 * 60 * 1000, // Consider data stale after 1 hour
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 5000),
  });
}

function useModelCapabilities(modelName: string | undefined, enabled: boolean) {
  return useQuery({
    ...modelCapabilitiesQuery(modelName),
    enabled: Boolean(modelName) && enabled,
  });
}

export function useHasVisionCapability(
  modelName: string | undefined,
  enabled = true,
) {
  const { data: capabilitiesResponse } = useModelCapabilities(modelName, enabled);
  return capabilitiesResponse?.capabilities?.includes("vision") ?? false;
}

export function useHasToolsCapability(
  modelName: string | undefined,
  enabled = true,
) {
  const { data: capabilitiesResponse } = useModelCapabilities(modelName, enabled);
  return capabilitiesResponse?.capabilities?.includes("tools") ?? false;
}
