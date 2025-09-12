import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getCampaigns, getCampaignById } from '@/actions/campaigns';
import { queryKeys } from '@/lib/query/client';
import { useFiltersStore } from '@/store';
import { useMemo } from 'react';

// Hook to fetch all campaigns with filtering
export function useCampaigns() {
  const { 
    campaignsSearchTerm, 
    selectedCampaignStatuses, 
    campaignsDateRange,
    campaignsSortBy,
    campaignsSortOrder,
  } = useFiltersStore();

  const filters = useMemo(() => ({
    search: campaignsSearchTerm,
    statuses: Array.from(selectedCampaignStatuses),
    dateRange: campaignsDateRange,
    sortBy: campaignsSortBy,
    sortOrder: campaignsSortOrder,
  }), [
    campaignsSearchTerm,
    selectedCampaignStatuses,
    campaignsDateRange,
    campaignsSortBy,
    campaignsSortOrder,
  ]);

  return useQuery({
    queryKey: queryKeys.campaigns.list(filters),
    queryFn: async () => {
      const result = await getCampaigns();
      if (!result.success) {
        throw new Error(result.error);
      }
      return result.data;
    },
    // Enable background refetching
    refetchOnWindowFocus: true,
    refetchOnMount: true,
    // Stale time of 2 minutes for campaigns
    staleTime: 2 * 60 * 1000,
  });
}

// Hook to fetch a single campaign
export function useCampaign(campaignId: string | null) {
  return useQuery({
    queryKey: queryKeys.campaigns.detail(campaignId || ''),
    queryFn: async () => {
      if (!campaignId) throw new Error('Campaign ID is required');
      
      const result = await getCampaignById(campaignId);
      if (!result.success) {
        throw new Error(result.error);
      }
      return result.data;
    },
    enabled: !!campaignId,
    // Campaign details can be cached longer
    staleTime: 5 * 60 * 1000,
  });
}

// Hook for creating campaigns with optimistic updates
export function useCreateCampaign() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (campaignData: any) => {
      // TODO: Implement createCampaign server action
      // const result = await createCampaign(campaignData);
      // if (!result.success) {
      //   throw new Error(result.error);
      // }
      // return result.data;
      throw new Error('Create campaign not implemented yet');
    },
    // Optimistic update
    onMutate: async (newCampaign) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: queryKeys.campaigns.all });

      // Snapshot the previous value
      const previousCampaigns = queryClient.getQueryData(queryKeys.campaigns.lists());

      // Optimistically update to the new value
      if (previousCampaigns) {
        const optimisticCampaign = {
          id: `temp-${Date.now()}`,
          ...newCampaign,
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        queryClient.setQueryData(
          queryKeys.campaigns.lists(),
          (old: any[]) => [optimisticCampaign, ...old]
        );
      }

      // Return a context object with the snapshotted value
      return { previousCampaigns };
    },
    // If the mutation fails, use the context returned from onMutate to roll back
    onError: (err, newCampaign, context) => {
      if (context?.previousCampaigns) {
        queryClient.setQueryData(queryKeys.campaigns.lists(), context.previousCampaigns);
      }
    },
    // Always refetch after error or success
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.campaigns.all });
    },
  });
}

// Hook for updating campaigns
export function useUpdateCampaign() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      // TODO: Implement updateCampaign server action
      throw new Error('Update campaign not implemented yet');
    },
    onSuccess: (data, variables) => {
      // Update the specific campaign in cache
      queryClient.setQueryData(
        queryKeys.campaigns.detail(variables.id),
        data
      );
      
      // Invalidate campaigns list to refetch
      queryClient.invalidateQueries({ queryKey: queryKeys.campaigns.lists() });
    },
  });
}

// Hook for deleting campaigns
export function useDeleteCampaign() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (campaignId: string) => {
      // TODO: Implement deleteCampaign server action
      throw new Error('Delete campaign not implemented yet');
    },
    onSuccess: (data, campaignId) => {
      // Remove the campaign from cache
      queryClient.removeQueries({ queryKey: queryKeys.campaigns.detail(campaignId) });
      
      // Update campaigns list by removing the deleted campaign
      queryClient.setQueriesData(
        { queryKey: queryKeys.campaigns.lists() },
        (old: any[]) => old?.filter((campaign) => campaign.id !== campaignId)
      );
    },
  });
}

// Hook to prefetch campaign data
export function usePrefetchCampaign() {
  const queryClient = useQueryClient();

  return (campaignId: string) => {
    queryClient.prefetchQuery({
      queryKey: queryKeys.campaigns.detail(campaignId),
      queryFn: async () => {
        const result = await getCampaignById(campaignId);
        if (!result.success) {
          throw new Error(result.error);
        }
        return result.data;
      },
      staleTime: 5 * 60 * 1000,
    });
  };
}