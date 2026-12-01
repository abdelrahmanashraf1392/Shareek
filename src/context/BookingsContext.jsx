import { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'

const BookingsContext = createContext(null)

export function BookingsProvider({ children }) {
  const [bookings, setBookings] = useLocalStorage('shareek-bookings', [])

  const addBooking = (data) => {
    const booking = {
      id: `b${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
      ...data,
    }
    setBookings([...bookings, booking])
    return booking
  }

  const setStatus = (id, status) => {
    setBookings(bookings.map((b) => (b.id === id ? { ...b, status } : b)))
  }

  // الباحث بيلغي حجزه: بنغيّر الحالة لـ cancelled (مش بنمسحه عشان يفضل في السجل)
  const cancelBooking = (id) => setStatus(id, 'cancelled')

  return <BookingsContext.Provider value={{ bookings, addBooking, setStatus, cancelBooking }}>{children}</BookingsContext.Provider>
}

export function useBookings() {
  const ctx = useContext(BookingsContext)
  if (!ctx) throw new Error('useBookings must be used inside <BookingsProvider>')
  return ctx
}
