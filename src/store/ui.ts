import { create } from 'zustand';

interface UIState {
  // Modal states
  isCreateCampaignModalOpen: boolean;
  isEditCampaignModalOpen: boolean;
  isDeleteCampaignModalOpen: boolean;
  isCreateLeadModalOpen: boolean;
  isEditLeadModalOpen: boolean;
  isDeleteLeadModalOpen: boolean;
  isBulkActionModalOpen: boolean;
  
  // Side sheet states
  isLeadDetailSheetOpen: boolean;
  isCampaignDetailSheetOpen: boolean;
  isFiltersSheetOpen: boolean;
  
  // Currently selected items for modals/sheets
  selectedLeadForEdit: string | null;
  selectedCampaignForEdit: string | null;
  selectedLeadForDetail: string | null;
  selectedCampaignForDetail: string | null;
  
  // Loading states
  isCreatingCampaign: boolean;
  isUpdatingCampaign: boolean;
  isDeletingCampaign: boolean;
  isCreatingLead: boolean;
  isUpdatingLead: boolean;
  isDeletingLead: boolean;
  isBulkActionLoading: boolean;
  
  // Modal actions
  openCreateCampaignModal: () => void;
  closeCreateCampaignModal: () => void;
  openEditCampaignModal: (campaignId: string) => void;
  closeEditCampaignModal: () => void;
  openDeleteCampaignModal: (campaignId: string) => void;
  closeDeleteCampaignModal: () => void;
  
  openCreateLeadModal: () => void;
  closeCreateLeadModal: () => void;
  openEditLeadModal: (leadId: string) => void;
  closeEditLeadModal: () => void;
  openDeleteLeadModal: (leadId: string) => void;
  closeDeleteLeadModal: () => void;
  
  openBulkActionModal: () => void;
  closeBulkActionModal: () => void;
  
  // Side sheet actions
  openLeadDetailSheet: (leadId: string) => void;
  closeLeadDetailSheet: () => void;
  openCampaignDetailSheet: (campaignId: string) => void;
  closeCampaignDetailSheet: () => void;
  openFiltersSheet: () => void;
  closeFiltersSheet: () => void;
  
  // Loading state actions
  setCreatingCampaign: (loading: boolean) => void;
  setUpdatingCampaign: (loading: boolean) => void;
  setDeletingCampaign: (loading: boolean) => void;
  setCreatingLead: (loading: boolean) => void;
  setUpdatingLead: (loading: boolean) => void;
  setDeletingLead: (loading: boolean) => void;
  setBulkActionLoading: (loading: boolean) => void;
  
  // Close all modals/sheets
  closeAllModals: () => void;
  closeAllSheets: () => void;
  closeAll: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  // Initial modal states
  isCreateCampaignModalOpen: false,
  isEditCampaignModalOpen: false,
  isDeleteCampaignModalOpen: false,
  isCreateLeadModalOpen: false,
  isEditLeadModalOpen: false,
  isDeleteLeadModalOpen: false,
  isBulkActionModalOpen: false,
  
  // Initial side sheet states
  isLeadDetailSheetOpen: false,
  isCampaignDetailSheetOpen: false,
  isFiltersSheetOpen: false,
  
  // Initial selected items
  selectedLeadForEdit: null,
  selectedCampaignForEdit: null,
  selectedLeadForDetail: null,
  selectedCampaignForDetail: null,
  
  // Initial loading states
  isCreatingCampaign: false,
  isUpdatingCampaign: false,
  isDeletingCampaign: false,
  isCreatingLead: false,
  isUpdatingLead: false,
  isDeletingLead: false,
  isBulkActionLoading: false,
  
  // Modal actions
  openCreateCampaignModal: () => set({ isCreateCampaignModalOpen: true }),
  closeCreateCampaignModal: () => set({ isCreateCampaignModalOpen: false }),
  
  openEditCampaignModal: (campaignId: string) => 
    set({ 
      isEditCampaignModalOpen: true,
      selectedCampaignForEdit: campaignId,
    }),
  closeEditCampaignModal: () => 
    set({ 
      isEditCampaignModalOpen: false,
      selectedCampaignForEdit: null,
    }),
    
  openDeleteCampaignModal: (campaignId: string) => 
    set({ 
      isDeleteCampaignModalOpen: true,
      selectedCampaignForEdit: campaignId,
    }),
  closeDeleteCampaignModal: () => 
    set({ 
      isDeleteCampaignModalOpen: false,
      selectedCampaignForEdit: null,
    }),
  
  openCreateLeadModal: () => set({ isCreateLeadModalOpen: true }),
  closeCreateLeadModal: () => set({ isCreateLeadModalOpen: false }),
  
  openEditLeadModal: (leadId: string) => 
    set({ 
      isEditLeadModalOpen: true,
      selectedLeadForEdit: leadId,
    }),
  closeEditLeadModal: () => 
    set({ 
      isEditLeadModalOpen: false,
      selectedLeadForEdit: null,
    }),
    
  openDeleteLeadModal: (leadId: string) => 
    set({ 
      isDeleteLeadModalOpen: true,
      selectedLeadForEdit: leadId,
    }),
  closeDeleteLeadModal: () => 
    set({ 
      isDeleteLeadModalOpen: false,
      selectedLeadForEdit: null,
    }),
  
  openBulkActionModal: () => set({ isBulkActionModalOpen: true }),
  closeBulkActionModal: () => set({ isBulkActionModalOpen: false }),
  
  // Side sheet actions
  openLeadDetailSheet: (leadId: string) => 
    set({ 
      isLeadDetailSheetOpen: true,
      selectedLeadForDetail: leadId,
    }),
  closeLeadDetailSheet: () => 
    set({ 
      isLeadDetailSheetOpen: false,
      selectedLeadForDetail: null,
    }),
    
  openCampaignDetailSheet: (campaignId: string) => 
    set({ 
      isCampaignDetailSheetOpen: true,
      selectedCampaignForDetail: campaignId,
    }),
  closeCampaignDetailSheet: () => 
    set({ 
      isCampaignDetailSheetOpen: false,
      selectedCampaignForDetail: null,
    }),
  
  openFiltersSheet: () => set({ isFiltersSheetOpen: true }),
  closeFiltersSheet: () => set({ isFiltersSheetOpen: false }),
  
  // Loading state actions
  setCreatingCampaign: (loading: boolean) => set({ isCreatingCampaign: loading }),
  setUpdatingCampaign: (loading: boolean) => set({ isUpdatingCampaign: loading }),
  setDeletingCampaign: (loading: boolean) => set({ isDeletingCampaign: loading }),
  setCreatingLead: (loading: boolean) => set({ isCreatingLead: loading }),
  setUpdatingLead: (loading: boolean) => set({ isUpdatingLead: loading }),
  setDeletingLead: (loading: boolean) => set({ isDeletingLead: loading }),
  setBulkActionLoading: (loading: boolean) => set({ isBulkActionLoading: loading }),
  
  // Close all actions
  closeAllModals: () => 
    set({
      isCreateCampaignModalOpen: false,
      isEditCampaignModalOpen: false,
      isDeleteCampaignModalOpen: false,
      isCreateLeadModalOpen: false,
      isEditLeadModalOpen: false,
      isDeleteLeadModalOpen: false,
      isBulkActionModalOpen: false,
      selectedLeadForEdit: null,
      selectedCampaignForEdit: null,
    }),
    
  closeAllSheets: () => 
    set({
      isLeadDetailSheetOpen: false,
      isCampaignDetailSheetOpen: false,
      isFiltersSheetOpen: false,
      selectedLeadForDetail: null,
      selectedCampaignForDetail: null,
    }),
    
  closeAll: () => 
    set({
      isCreateCampaignModalOpen: false,
      isEditCampaignModalOpen: false,
      isDeleteCampaignModalOpen: false,
      isCreateLeadModalOpen: false,
      isEditLeadModalOpen: false,
      isDeleteLeadModalOpen: false,
      isBulkActionModalOpen: false,
      isLeadDetailSheetOpen: false,
      isCampaignDetailSheetOpen: false,
      isFiltersSheetOpen: false,
      selectedLeadForEdit: null,
      selectedCampaignForEdit: null,
      selectedLeadForDetail: null,
      selectedCampaignForDetail: null,
    }),
}));