import { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'

const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage('shareek-favorites', [])

  const isFavorite = (userId, listingId) =>
    favorites.some((f) => f.userId === userId && f.listingId === listingId)

  const toggleFavorite = (userId, listingId) => {
    if (isFavorite(userId, listingId)) {
      setFavorites(favorites.filter((f) => !(f.userId === userId && f.listingId === listingId)))
    } else {
      setFavorites([...favorites, { userId, listingId }])
    }
  }

  const favoriteIdsOf = (userId) => favorites.filter((f) => f.userId === userId).map((f) => f.listingId)

  return (
    <FavoritesContext.Provider value={{ isFavorite, toggleFavorite, favoriteIdsOf }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites must be used inside <FavoritesProvider>')
  return ctx
}
