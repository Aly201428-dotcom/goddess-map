import { create } from 'zustand';
import type { Goddess, FilterState, Tour } from '../types/goddess';

interface GoddessStore {
  // Selected goddess
  selectedGoddessId: string | null;
  setSelectedGoddess: (id: string | null) => void;

  // Panel
  isPanelOpen: boolean;
  openPanel: () => void;
  closePanel: () => void;

  // Theme
  theme: 'dunhuang' | 'cosmic';
  toggleTheme: () => void;

  // Filters
  filters: FilterState;
  setFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  clearFilters: () => void;

  // Tour
  currentTourId: string | null;
  currentTourStep: number;
  setTour: (tourId: string | null) => void;
  nextTourStep: () => void;
  prevTourStep: () => void;

  // Compare mode
  compareIds: string[];
  toggleCompare: (id: string) => void;
  clearCompare: () => void;

  // Show all flow lines
  showAllFlowLines: boolean;
  toggleFlowLines: () => void;

  // Data
  goddesses: Goddess[];
  setGoddesses: (data: Goddess[]) => void;
  tours: Tour[];
  setTours: (data: Tour[]) => void;

  // Filtered results
  filteredGoddesses: () => Goddess[];
}

const defaultFilters: FilterState = {
  ethnicity: [],
  domains: [],
  evolutionTypes: [],
  dynasties: [],
  searchQuery: '',
};

export const useStore = create<GoddessStore>((set, get) => ({
  selectedGoddessId: null,
  setSelectedGoddess: (id) => {
    if (id) {
      set({ selectedGoddessId: id, isPanelOpen: true });
    } else {
      set({ selectedGoddessId: null, isPanelOpen: false });
    }
  },

  isPanelOpen: false,
  openPanel: () => set({ isPanelOpen: true }),
  closePanel: () => set({ isPanelOpen: false, selectedGoddessId: null }),

  theme: 'dunhuang',
  toggleTheme: () => set((s) => ({ theme: s.theme === 'dunhuang' ? 'cosmic' : 'dunhuang' })),

  filters: { ...defaultFilters },
  setFilter: (key, value) => set((s) => ({
    filters: { ...s.filters, [key]: value },
  })),
  clearFilters: () => set({ filters: { ...defaultFilters } }),

  currentTourId: null,
  currentTourStep: 0,
  setTour: (tourId) => set({ currentTourId: tourId, currentTourStep: 0 }),
  nextTourStep: () => set((s) => ({ currentTourStep: s.currentTourStep + 1 })),
  prevTourStep: () => set((s) => ({ currentTourStep: Math.max(0, s.currentTourStep - 1) })),

  compareIds: [],
  toggleCompare: (id) => set((s) => {
    const exists = s.compareIds.includes(id);
    return {
      compareIds: exists
        ? s.compareIds.filter((x) => x !== id)
        : s.compareIds.length < 2
          ? [...s.compareIds, id]
          : s.compareIds,
    };
  }),
  clearCompare: () => set({ compareIds: [] }),

  showAllFlowLines: false,
  toggleFlowLines: () => set((s) => ({ showAllFlowLines: !s.showAllFlowLines })),

  goddesses: [],
  setGoddesses: (data) => set({ goddesses: data }),
  tours: [],
  setTours: (data) => set({ tours: data }),

  filteredGoddesses: () => {
    const { goddesses, filters } = get();
    return goddesses.filter((g) => {
      if (filters.ethnicity.length > 0 && !g.ethnicity.some((e) => filters.ethnicity.includes(e))) return false;
      if (filters.domains.length > 0 && !g.originalDomain.functions.some((d) => filters.domains.includes(d))) return false;
      if (filters.evolutionTypes.length > 0 && !filters.evolutionTypes.includes(g.evolution.type)) return false;
      if (filters.dynasties.length > 0 && !filters.dynasties.includes(g.evolution.timeOfChange)) return false;
      if (filters.searchQuery) {
        const q = filters.searchQuery.toLowerCase();
        if (
          !g.name.includes(q) &&
          !g.nameRomanized.toLowerCase().includes(q) &&
          !g.aliases.some((a) => a.includes(q)) &&
          !g.primaryRegion.includes(q) &&
          !g.originalDomain.title.includes(q)
        ) return false;
      }
      return true;
    });
  },
}));
