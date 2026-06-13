// Persist state to localStorage
const STORAGE_KEY = 'journal-app-state'

export const loadPersistedState = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : null
  } catch (error) {
    console.error('Error loading persisted state:', error)
    return null
  }
}

export const persistState = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch (error) {
    console.error('Error persisting state:', error)
  }
}

export const clearPersistedState = () => {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (error) {
    console.error('Error clearing persisted state:', error)
  }
}
