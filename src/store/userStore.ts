import { create } from "zustand";
import { userData } from "../data/trek";

export const userStore = create<userData>()((set) => ({
  isAuthenticated: false,
  user: null,
  savedTrailIds: [],
  login: (user, isAuthenticated) => set(() => ({ user, isAuthenticated })),
  logout: () => set(() => ({ user: null, isAuthenticated: false, savedTrailIds: [] })),
  toggleSavedTrail: (trailId) =>
    set((state) => ({
      savedTrailIds: state.savedTrailIds.includes(trailId)
        ? state.savedTrailIds.filter((id) => id !== trailId)
        : [...state.savedTrailIds, trailId],
    })),
}));
