import { create } from 'zustand';
import type { InspectorTab } from '@/types';

interface AppStoreState {
  selectedAppId: string;
  selectedNodeId: string | null;
  isMobilePanelOpen: boolean;
  activeInspectorTab: InspectorTab;
  simulateError: boolean;
}

interface AppStoreActions {
  setSelectedAppId: (id: string) => void;
  setSelectedNodeId: (id: string | null) => void;
  setMobilePanelOpen: (open: boolean) => void;
  toggleMobilePanel: () => void;
  setActiveInspectorTab: (tab: InspectorTab) => void;
  toggleSimulateError: () => void;
}

type AppStore = AppStoreState & AppStoreActions;

export const useAppStore = create<AppStore>((set) => ({
  // ─── State ────────────────────────────────────────────────────────────────
  selectedAppId: 'supertokens-golang',
  selectedNodeId: null,
  isMobilePanelOpen: false,
  activeInspectorTab: 'config',
  simulateError: false,

  // ─── Actions ──────────────────────────────────────────────────────────────
  setSelectedAppId: (id) =>
    set({ selectedAppId: id, selectedNodeId: null }),

  setSelectedNodeId: (id) =>
    set({ selectedNodeId: id }),

  setMobilePanelOpen: (open) =>
    set({ isMobilePanelOpen: open }),

  toggleMobilePanel: () =>
    set((state) => ({ isMobilePanelOpen: !state.isMobilePanelOpen })),

  setActiveInspectorTab: (tab) =>
    set({ activeInspectorTab: tab }),

  toggleSimulateError: () =>
    set((state) => ({ simulateError: !state.simulateError })),
}));

// ─── Selectors ──────────────────────────────────────────────────────────────
export const selectSelectedAppId = (s: AppStore) => s.selectedAppId;
export const selectSelectedNodeId = (s: AppStore) => s.selectedNodeId;
export const selectIsMobilePanelOpen = (s: AppStore) => s.isMobilePanelOpen;
export const selectActiveInspectorTab = (s: AppStore) => s.activeInspectorTab;
export const selectSimulateError = (s: AppStore) => s.simulateError;
