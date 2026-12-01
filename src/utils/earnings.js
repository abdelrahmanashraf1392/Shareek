export const bookingEarning = (booking) => booking.rent * booking.months

export const totalEarnings = (bookings) =>
  bookings.filter((b) => b.status === 'accepted').reduce((sum, b) => sum + bookingEarning(b), 0)
