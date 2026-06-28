import { create } from "zustand"

interface AppState {
  isCreateEventModalOpen: boolean
  isNewApiKeyModalOpen: boolean
  openCreateEventModal: () => void
  closeCreateEventModal: () => void
  openNewApiKeyModal: () => void
  closeNewApiKeyModal: () => void
}

export const useAppStore = create<AppState>((set) => ({
  isCreateEventModalOpen: false,
  isNewApiKeyModalOpen: false,
  openCreateEventModal: () => set({ isCreateEventModalOpen: true }),
  closeCreateEventModal: () => set({ isCreateEventModalOpen: false }),
  openNewApiKeyModal: () => set({ isNewApiKeyModalOpen: true }),
  closeNewApiKeyModal: () => set({ isNewApiKeyModalOpen: false }),
}))
