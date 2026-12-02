// 週五、週六住宿加價 20%
const WEEKEND_RATE = 1.2
const EMPTY = { nights: 0, total: 0, weekendNights: 0 }

// 使用者本地時區的今天，格式 'YYYY-MM-DD'（'sv-SE' 這個語系剛好是這個格式）
export function getToday() {
  return new Date().toLocaleDateString('sv-SE')
}

// 在 'YYYY-MM-DD' 上加天數，回傳 'YYYY-MM-DD'
export function addDays(dateString, days) {
  const date = new Date(dateString)
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString().slice(0, 10)
}

// 檢查是不是真的存在的 'YYYY-MM-DD'（例如 2026-02-30 會被擋下）
export function isValidDateString(dateString) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
    return false
  }

  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) {
    return false
  }
  return date.toISOString().slice(0, 10) === dateString
}

export function calculateBooking({ checkIn, checkOut, basePrice, today }) {
  if (!checkIn || !checkOut) return { ...EMPTY, error: 'MISSING_DATE' }

  if (!isValidDateString(checkIn) || !isValidDateString(checkOut))
    return { ...EMPTY, error: 'INVALID_DATE' }

  const start = new Date(checkIn)
  const end = new Date(checkOut)
  if (end <= start) return { ...EMPTY, error: 'INVALID_RANGE' }
  if (today && checkIn < today) return { ...EMPTY, error: 'PAST_DATE' }

  let nights = 0
  let weekendNights = 0
  let total = 0

  // 從入住日走到退房日的前一天，每一晚判斷是不是週五、週六
  const day = new Date(start)
  while (day < end) {
    const weekday = day.getUTCDay() // 週日 = 0 … 週六 = 6
    if (weekday === 5 || weekday === 6) {
      weekendNights++
      total += Math.round(basePrice * WEEKEND_RATE)
    } else {
      total += basePrice
    }
    nights++
    day.setUTCDate(day.getUTCDate() + 1)
  }

  return { nights, total, weekendNights, error: null }
}
