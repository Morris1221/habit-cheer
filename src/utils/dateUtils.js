export const getTodayString = () => {
  return new Date().toISOString().split('T')[0]
}

export const getYesterdayString = () => {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return d.toISOString().split('T')[0]
}

export const isCompletedToday = (lastCheckedDate) => {
  return lastCheckedDate === getTodayString()
}

export const getTimeSlot = (hour) => {
  if (hour >= 6 && hour < 12) return 0
  if (hour >= 12 && hour < 15) return 1
  if (hour >= 15 && hour < 18) return 2
  return 3
}
