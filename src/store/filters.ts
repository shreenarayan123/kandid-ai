import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

type LeadStatus = 'pending' | 'contacted' | 'responded' | 'converted';
type CampaignStatus = 'draft' | 'active' | 'paused' | 'completed';

interface FiltersState {
  // Search terms
  leadsSearchTerm: string;
  campaignsSearchTerm: string;
  
  // Tab states
  leadsActiveTab: 'all' | 'pending' | 'contacted' | 'responded' | 'converted';
  campaignsActiveTab: 'all' | 'active' | 'inactive';
  
  // Lead filters
  selectedLeadStatuses: Set<LeadStatus>;
  selectedCampaignForLeads: string | null;
  leadsDateRange: {
    from: Date | null;
    to: Date | null;
  };
  
  // Campaign filters
  selectedCampaignStatuses: Set<CampaignStatus>;
  campaignsDateRange: {
    from: Date | null;
    to: Date | null;
  };
  
  // Sorting
  leadsSortBy: 'name' | 'company' | 'status' | 'activity' | 'lastContact' | 'createdAt';
  leadsSortOrder: 'asc' | 'desc';
  campaignsSortBy: 'name' | 'status' | 'totalLeads' | 'acceptanceRate' | 'createdAt';
  campaignsSortOrder: 'asc' | 'desc';
  
  // Search actions
  setLeadsSearchTerm: (term: string) => void;
  setCampaignsSearchTerm: (term: string) => void;
  clearSearchTerms: () => void;
  
  // Tab actions
  setLeadsActiveTab: (tab: FiltersState['leadsActiveTab']) => void;
  setCampaignsActiveTab: (tab: FiltersState['campaignsActiveTab']) => void;
  
  // Lead filter actions
  toggleLeadStatus: (status: LeadStatus) => void;
  setSelectedLeadStatuses: (statuses: Set<LeadStatus>) => void;
  clearLeadStatusFilters: () => void;
  setSelectedCampaignForLeads: (campaignId: string | null) => void;
  setLeadsDateRange: (from: Date | null, to: Date | null) => void;
  
  // Campaign filter actions
  toggleCampaignStatus: (status: CampaignStatus) => void;
  setSelectedCampaignStatuses: (statuses: Set<CampaignStatus>) => void;
  clearCampaignStatusFilters: () => void;
  setCampaignsDateRange: (from: Date | null, to: Date | null) => void;
  
  // Sorting actions
  setLeadsSorting: (sortBy: FiltersState['leadsSortBy'], order: 'asc' | 'desc') => void;
  setCampaignsSorting: (sortBy: FiltersState['campaignsSortBy'], order: 'asc' | 'desc') => void;
  
  // Reset actions
  resetLeadsFilters: () => void;
  resetCampaignsFilters: () => void;
  resetAllFilters: () => void;
}

const defaultState = {
  leadsSearchTerm: '',
  campaignsSearchTerm: '',
  leadsActiveTab: 'all' as const,
  campaignsActiveTab: 'all' as const,
  selectedLeadStatuses: new Set<LeadStatus>(),
  selectedCampaignForLeads: null,
  leadsDateRange: { from: null, to: null },
  selectedCampaignStatuses: new Set<CampaignStatus>(),
  campaignsDateRange: { from: null, to: null },
  leadsSortBy: 'createdAt' as const,
  leadsSortOrder: 'desc' as const,
  campaignsSortBy: 'createdAt' as const,
  campaignsSortOrder: 'desc' as const,
};

export const useFiltersStore = create<FiltersState>()(
  persist(
    (set, get) => ({
      ...defaultState,
      
      // Search actions
      setLeadsSearchTerm: (term: string) => set({ leadsSearchTerm: term }),
      setCampaignsSearchTerm: (term: string) => set({ campaignsSearchTerm: term }),
      clearSearchTerms: () => set({ leadsSearchTerm: '', campaignsSearchTerm: '' }),
      
      // Tab actions
      setLeadsActiveTab: (tab: FiltersState['leadsActiveTab']) => set({ leadsActiveTab: tab }),
      setCampaignsActiveTab: (tab: FiltersState['campaignsActiveTab']) => set({ campaignsActiveTab: tab }),
      
      // Lead filter actions
      toggleLeadStatus: (status: LeadStatus) =>
        set((state) => {
          const newStatuses = new Set(state.selectedLeadStatuses);
          if (newStatuses.has(status)) {
            newStatuses.delete(status);
          } else {
            newStatuses.add(status);
          }
          return { selectedLeadStatuses: newStatuses };
        }),
        
      setSelectedLeadStatuses: (statuses: Set<LeadStatus>) =>
        set({ selectedLeadStatuses: statuses }),
        
      clearLeadStatusFilters: () =>
        set({ selectedLeadStatuses: new Set() }),
        
      setSelectedCampaignForLeads: (campaignId: string | null) =>
        set({ selectedCampaignForLeads: campaignId }),
        
      setLeadsDateRange: (from: Date | null, to: Date | null) =>
        set({ leadsDateRange: { from, to } }),
      
      // Campaign filter actions
      toggleCampaignStatus: (status: CampaignStatus) =>
        set((state) => {
          const newStatuses = new Set(state.selectedCampaignStatuses);
          if (newStatuses.has(status)) {
            newStatuses.delete(status);
          } else {
            newStatuses.add(status);
          }
          return { selectedCampaignStatuses: newStatuses };
        }),
        
      setSelectedCampaignStatuses: (statuses: Set<CampaignStatus>) =>
        set({ selectedCampaignStatuses: statuses }),
        
      clearCampaignStatusFilters: () =>
        set({ selectedCampaignStatuses: new Set() }),
        
      setCampaignsDateRange: (from: Date | null, to: Date | null) =>
        set({ campaignsDateRange: { from, to } }),
      
      // Sorting actions
      setLeadsSorting: (sortBy: FiltersState['leadsSortBy'], order: 'asc' | 'desc') =>
        set({ leadsSortBy: sortBy, leadsSortOrder: order }),
        
      setCampaignsSorting: (sortBy: FiltersState['campaignsSortBy'], order: 'asc' | 'desc') =>
        set({ campaignsSortBy: sortBy, campaignsSortOrder: order }),
      
      // Reset actions
      resetLeadsFilters: () =>
        set({
          leadsSearchTerm: '',
          selectedLeadStatuses: new Set(),
          selectedCampaignForLeads: null,
          leadsDateRange: { from: null, to: null },
          leadsSortBy: 'createdAt',
          leadsSortOrder: 'desc',
        }),
        
      resetCampaignsFilters: () =>
        set({
          campaignsSearchTerm: '',
          campaignsActiveTab: 'all',
          selectedCampaignStatuses: new Set(),
          campaignsDateRange: { from: null, to: null },
          campaignsSortBy: 'createdAt',
          campaignsSortOrder: 'desc',
        }),
        
      resetAllFilters: () => set(defaultState),
    }),
    {
      name: 'filters-storage',
      storage: createJSONStorage(() => localStorage),
      // Only persist certain fields to avoid serialization issues with Sets and Dates
      partialize: (state) => ({
        leadsSearchTerm: state.leadsSearchTerm,
        campaignsSearchTerm: state.campaignsSearchTerm,
        leadsActiveTab: state.leadsActiveTab,
        campaignsActiveTab: state.campaignsActiveTab,
        selectedLeadStatuses: Array.from(state.selectedLeadStatuses),
        selectedCampaignForLeads: state.selectedCampaignForLeads,
        selectedCampaignStatuses: Array.from(state.selectedCampaignStatuses),
        leadsSortBy: state.leadsSortBy,
        leadsSortOrder: state.leadsSortOrder,
        campaignsSortBy: state.campaignsSortBy,
        campaignsSortOrder: state.campaignsSortOrder,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          // Convert arrays back to Sets
          state.selectedLeadStatuses = new Set(state.selectedLeadStatuses as any);
          state.selectedCampaignStatuses = new Set(state.selectedCampaignStatuses as any);
          // Reset date ranges (don't persist them as they can become stale)
          state.leadsDateRange = { from: null, to: null };
          state.campaignsDateRange = { from: null, to: null };
        }
      },
    }
  )
);