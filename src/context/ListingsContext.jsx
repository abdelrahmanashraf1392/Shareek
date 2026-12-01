import { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'
import { listings as mockListings } from '../data/listings.js'

const ListingsContext = createContext(null)

export function ListingsProvider({ children }) {
  const [listings, setListings] = useLocalStorage('shareek-listings', mockListings)

  const addListing = (data) => {
    const listing = { id: `l${Date.now()}`, active: true, ...data }
    setListings([...listings, listing])
    return listing
  }

  const setActive = (id, active) => {
    setListings(listings.map((l) => (l.id === id ? { ...l, active } : l)))
  }

  const removeListing = (id) => {
    setListings(listings.filter((l) => l.id !== id))
  }

  const activeListings = listings.filter((l) => l.active)

  return (
    <ListingsContext.Provider value={{ listings, activeListings, addListing, setActive, removeListing }}>
      {children}
    </ListingsContext.Provider>
  )
}

export function useListings() {
  const ctx = useContext(ListingsContext)
  if (!ctx) throw new Error('useListings must be used inside <ListingsProvider>')
  return ctx
}
