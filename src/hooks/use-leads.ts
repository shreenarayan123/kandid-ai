import { useQuery, useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getLeads, getLeadById, getLeadsByStatus, getLeadsStats } from '@/actions/leads';
import { queryKeys } from '@/lib/query/client';
import { useFiltersStore } from '@/store';
import { useMemo } from 'react';

// Enhanced server action for paginated leads
export async function getLeadsPaginated({
  page = 1,
  limit = 20,
  campaignId,
  search,
  statuses,
  sortBy = 'createdAt',
  sortOrder = 'desc',
}: {
  page?: number;
  limit?: number;
  campaignId?: string;
  search?: string;
  statuses?: string[];
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}) {
  // TODO: Update getLeads server action to support pagination
  // For now, we'll use the existing getLeads and simulate pagination
  const result = await getLeads(campaignId);
  
  if (!result.success) {
    throw new Error(result.error);
  }

  let filteredData = result.data;

  // Apply search filter
  if (search) {
    const searchLower = search.toLowerCase();
    filteredData = filteredData.filter(lead => 
      lead.name.toLowerCase().includes(searchLower) ||
      lead.company?.toLowerCase().includes(searchLower) ||
      lead.email?.toLowerCase().includes(searchLower)
    );
  }

  // Apply status filter
  if (statuses && statuses.length > 0) {
    filteredData = filteredData.filter(lead => statuses.includes(lead.status));
  }

  // Apply sorting
  filteredData.sort((a, b) => {
    let aValue, bValue;
    
    switch (sortBy) {
      case 'name':
        aValue = a.name;
        bValue = b.name;
        break;
      case 'company':
        aValue = a.company || '';
        bValue = b.company || '';
        break;
      case 'status':
        aValue = a.status;
        bValue = b.status;
        break;
      case 'activity':
        aValue = a.activity;
        bValue = b.activity;
        break;
      case 'lastContact':
        aValue = a.lastContact ? new Date(a.lastContact).getTime() : 0;
        bValue = b.lastContact ? new Date(b.lastContact).getTime() : 0;
        break;
      case 'createdAt':
      default:
        aValue = new Date(a.createdAt).getTime();
        bValue = new Date(b.createdAt).getTime();
        break;
    }

    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  // Simulate pagination
  const total = filteredData.length;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedData = filteredData.slice(startIndex, endIndex);

  return {
    data: paginatedData,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      hasNextPage: endIndex < total,
      hasPreviousPage: page > 1,
    },
  };
}

// Hook for infinite scrolling leads
export function useInfiniteLeads() {
  const { 
    leadsSearchTerm, 
    selectedLeadStatuses, 
    selectedCampaignForLeads,
    leadsSortBy,
    leadsSortOrder,
  } = useFiltersStore();

  const filters = useMemo(() => ({
    search: leadsSearchTerm,
    statuses: Array.from(selectedLeadStatuses),
    campaignId: selectedCampaignForLeads,
    sortBy: leadsSortBy,
    sortOrder: leadsSortOrder,
  }), [
    leadsSearchTerm,
    selectedLeadStatuses,
    selectedCampaignForLeads,
    leadsSortBy,
    leadsSortOrder,
  ]);

  return useInfiniteQuery({
    queryKey: queryKeys.leads.infinite(filters),
    queryFn: async ({ pageParam = 1 }) => {
      return await getLeadsPaginated({
        page: pageParam,
        limit: 20,
        search: filters.search,
        statuses: filters.statuses,
        campaignId: filters.campaignId || undefined,
        sortBy: filters.sortBy,
        sortOrder: filters.sortOrder,
      });
    },
    getNextPageParam: (lastPage) => {
      const { pagination } = lastPage;
      return pagination.hasNextPage ? pagination.page + 1 : undefined;
    },
    getPreviousPageParam: (firstPage) => {
      const { pagination } = firstPage;
      return pagination.hasPreviousPage ? pagination.page - 1 : undefined;
    },
    initialPageParam: 1,
    // Stale time of 1 minute for leads list
    staleTime: 1 * 60 * 1000,
  });
}

// Hook to fetch regular paginated leads (non-infinite)
export function useLeads() {
  const { 
    leadsSearchTerm, 
    selectedLeadStatuses, 
    selectedCampaignForLeads,
    leadsSortBy,
    leadsSortOrder,
  } = useFiltersStore();

  const filters = useMemo(() => ({
    search: leadsSearchTerm,
    statuses: Array.from(selectedLeadStatuses),
    campaignId: selectedCampaignForLeads,
    sortBy: leadsSortBy,
    sortOrder: leadsSortOrder,
  }), [
    leadsSearchTerm,
    selectedLeadStatuses,
    selectedCampaignForLeads,
    leadsSortBy,
    leadsSortOrder,
  ]);

  return useQuery({
    queryKey: queryKeys.leads.list(filters),
    queryFn: async () => {
      const result = await getLeads(filters.campaignId || undefined);
      if (!result.success) {
        throw new Error(result.error);
      }
      
      // Apply client-side filtering (until server action supports it)
      let filteredData = result.data;
      
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filteredData = filteredData.filter(lead => 
          lead.name.toLowerCase().includes(searchLower) ||
          lead.company?.toLowerCase().includes(searchLower) ||
          lead.email?.toLowerCase().includes(searchLower)
        );
      }
      
      if (filters.statuses.length > 0) {
        filteredData = filteredData.filter(lead => filters.statuses.includes(lead.status));
      }
      
      return filteredData;
    },
    staleTime: 1 * 60 * 1000,
  });
}

// Hook to fetch a single lead
export function useLead(leadId: string | null) {
  return useQuery({
    queryKey: queryKeys.leads.detail(leadId || ''),
    queryFn: async () => {
      if (!leadId) throw new Error('Lead ID is required');
      
      const result = await getLeadById(leadId);
      if (!result.success) {
        throw new Error(result.error);
      }
      return result.data;
    },
    enabled: !!leadId,
    staleTime: 5 * 60 * 1000,
  });
}

// Hook to fetch leads by status
export function useLeadsByStatus(status: 'pending' | 'contacted' | 'responded' | 'converted', campaignId?: string) {
  return useQuery({
    queryKey: queryKeys.leads.list({ status, campaignId }),
    queryFn: async () => {
      const result = await getLeadsByStatus(status, campaignId);
      if (!result.success) {
        throw new Error(result.error);
      }
      return result.data;
    },
    staleTime: 2 * 60 * 1000,
  });
}

// Hook to fetch leads statistics
export function useLeadsStats(campaignId?: string) {
  return useQuery({
    queryKey: campaignId ? queryKeys.leads.statsByCampaign(campaignId) : queryKeys.leads.stats(),
    queryFn: async () => {
      const result = await getLeadsStats(campaignId);
      if (!result.success) {
        throw new Error(result.error);
      }
      return result.data;
    },
    staleTime: 30 * 1000, // Stats can be more frequently updated
    refetchInterval: 60 * 1000, // Refetch every minute
  });
}

// Hook for creating leads with optimistic updates
export function useCreateLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (leadData: any) => {
      // TODO: Implement createLead server action
      throw new Error('Create lead not implemented yet');
    },
    onMutate: async (newLead) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.leads.all });

      const previousLeads = queryClient.getQueryData(queryKeys.leads.lists());

      if (previousLeads) {
        const optimisticLead = {
          id: `temp-${Date.now()}`,
          ...newLead,
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        queryClient.setQueryData(
          queryKeys.leads.lists(),
          (old: any[]) => [optimisticLead, ...old]
        );
      }

      return { previousLeads };
    },
    onError: (err, newLead, context) => {
      if (context?.previousLeads) {
        queryClient.setQueryData(queryKeys.leads.lists(), context.previousLeads);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.leads.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.leads.stats() });
    },
  });
}

// Hook for updating leads
export function useUpdateLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      // TODO: Implement updateLead server action
      throw new Error('Update lead not implemented yet');
    },
    onSuccess: (data, variables) => {
      queryClient.setQueryData(queryKeys.leads.detail(variables.id), data);
      queryClient.invalidateQueries({ queryKey: queryKeys.leads.lists() });
      queryClient.invalidateQueries({ queryKey: queryKeys.leads.stats() });
    },
  });
}

// Hook for bulk lead operations
export function useBulkLeadOperation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ leadIds, operation, data }: { 
      leadIds: string[]; 
      operation: 'update' | 'delete' | 'move'; 
      data?: any 
    }) => {
      // TODO: Implement bulk lead operations
      throw new Error('Bulk lead operations not implemented yet');
    },
    onSuccess: () => {
      // Invalidate all leads-related queries
      queryClient.invalidateQueries({ queryKey: queryKeys.leads.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.leads.stats() });
    },
  });
}

// Hook to prefetch lead data
export function usePrefetchLead() {
  const queryClient = useQueryClient();

  return (leadId: string) => {
    queryClient.prefetchQuery({
      queryKey: queryKeys.leads.detail(leadId),
      queryFn: async () => {
        const result = await getLeadById(leadId);
        if (!result.success) {
          throw new Error(result.error);
        }
        return result.data;
      },
      staleTime: 5 * 60 * 1000,
    });
  };
}