import { create } from 'zustand';

interface SelectionState {
  // Selected items
  selectedLeads: Set<string>;
  selectedCampaigns: Set<string>;
  
  // Selection actions for leads
  selectLead: (leadId: string) => void;
  deselectLead: (leadId: string) => void;
  toggleLeadSelection: (leadId: string) => void;
  selectAllLeads: (leadIds: string[]) => void;
  clearLeadSelection: () => void;
  
  // Selection actions for campaigns
  selectCampaign: (campaignId: string) => void;
  deselectCampaign: (campaignId: string) => void;
  toggleCampaignSelection: (campaignId: string) => void;
  selectAllCampaigns: (campaignIds: string[]) => void;
  clearCampaignSelection: () => void;
  
  // Clear all selections
  clearAllSelections: () => void;
}

export const useSelectionStore = create<SelectionState>((set, get) => ({
  selectedLeads: new Set(),
  selectedCampaigns: new Set(),
  
  // Lead selection actions
  selectLead: (leadId: string) =>
    set((state) => ({
      selectedLeads: new Set([...state.selectedLeads, leadId]),
    })),
    
  deselectLead: (leadId: string) =>
    set((state) => {
      const newSelection = new Set(state.selectedLeads);
      newSelection.delete(leadId);
      return { selectedLeads: newSelection };
    }),
    
  toggleLeadSelection: (leadId: string) => {
    const { selectedLeads, selectLead, deselectLead } = get();
    if (selectedLeads.has(leadId)) {
      deselectLead(leadId);
    } else {
      selectLead(leadId);
    }
  },
  
  selectAllLeads: (leadIds: string[]) =>
    set({ selectedLeads: new Set(leadIds) }),
    
  clearLeadSelection: () =>
    set({ selectedLeads: new Set() }),
  
  // Campaign selection actions
  selectCampaign: (campaignId: string) =>
    set((state) => ({
      selectedCampaigns: new Set([...state.selectedCampaigns, campaignId]),
    })),
    
  deselectCampaign: (campaignId: string) =>
    set((state) => {
      const newSelection = new Set(state.selectedCampaigns);
      newSelection.delete(campaignId);
      return { selectedCampaigns: newSelection };
    }),
    
  toggleCampaignSelection: (campaignId: string) => {
    const { selectedCampaigns, selectCampaign, deselectCampaign } = get();
    if (selectedCampaigns.has(campaignId)) {
      deselectCampaign(campaignId);
    } else {
      selectCampaign(campaignId);
    }
  },
  
  selectAllCampaigns: (campaignIds: string[]) =>
    set({ selectedCampaigns: new Set(campaignIds) }),
    
  clearCampaignSelection: () =>
    set({ selectedCampaigns: new Set() }),
  
  // Clear all selections
  clearAllSelections: () =>
    set({
      selectedLeads: new Set(),
      selectedCampaigns: new Set(),
    }),
}));