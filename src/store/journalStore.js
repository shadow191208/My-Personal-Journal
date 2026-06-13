import { create } from 'zustand'
import { loadPersistedState, persistState } from './persistence'

export const useJournalStore = create((set) => {
  // Load initial state from localStorage
  const initialState = loadPersistedState()

  const store = {
    entries: initialState?.entries || [],
    moods: initialState?.moods || [],
    favorites: initialState?.favorites || [],
    settings: initialState?.settings || {
      brightness: 100,
      colorTone: 'blue',
      backgroundImage: null,
    },

    // Entries
    addEntry: (entry) =>
      set((state) => ({
        entries: [entry, ...state.entries],
      })),

    updateEntry: (id, updatedEntry) =>
      set((state) => ({
        entries: state.entries.map((e) => (e.id === id ? updatedEntry : e)),
      })),

    deleteEntry: (id) =>
      set((state) => ({
        entries: state.entries.filter((e) => e.id !== id),
      })),

    // Moods
    setMoods: (moods) =>
      set(() => ({
        moods,
      })),

    // Favorites
    addFavorite: (entry) =>
      set((state) => ({
        favorites: [entry, ...state.favorites],
      })),

    removeFavorite: (id) =>
      set((state) => ({
        favorites: state.favorites.filter((f) => f.id !== id),
      })),

    // Settings
    updateSettings: (newSettings) =>
      set((state) => ({
        settings: { ...state.settings, ...newSettings },
      })),
  }

  return store
}, {
  // Using getState to get the current state and auto-persist
  // This is not ideal, better to use subscriptions
})

// Auto-persist on state changes using subscribe
export const subscribeToJournalStore = () => {
  let previousState = useJournalStore.getState()
  
  useJournalStore.subscribe((state) => {
    // Check if state changed (entries, moods, favorites, or settings)
    if (
      JSON.stringify(previousState.entries) !== JSON.stringify(state.entries) ||
      JSON.stringify(previousState.favorites) !== JSON.stringify(state.favorites) ||
      JSON.stringify(previousState.settings) !== JSON.stringify(state.settings)
    ) {
      persistState(state)
    }
    previousState = state
  })
}
