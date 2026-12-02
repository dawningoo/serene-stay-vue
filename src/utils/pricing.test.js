import { describe, expect, it } from 'vitest'
import { addDays, calculateBooking, isValidDateString } from './pricing'

describe('addDays', () => {
  it('addDays 可以跨月、跨年', () => {
    expect(addDays('2026-11-30', 1)).toBe('2026-12-01')
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01')
  })
})

describe('isValidDateString', () => {
  it('日期合法', () => {
    expect(isValidDateString('2026-01-01')).toBe(true)
  })

  it('日期閏年', () => {
    expect(isValidDateString('2028-02-29')).toBe(true)
  })

  it('日期非閏年', () => {
    expect(isValidDateString('2026-02-29')).toBe(false)
  })

  it('無此日期', () => {
    expect(isValidDateString('2026-02-30')).toBe(false)
  })

  it('月份錯誤', () => {
    expect(isValidDateString('2026-13-01')).toBe(false)
  })

  it('月日位數錯誤', () => {
    expect(isValidDateString('2026-1-1')).toBe(false)
  })

  it('非日期', () => {
    expect(isValidDateString('xyz')).toBe(false)
  })

  it('空字串', () => {
    expect(isValidDateString('')).toBe(false)
  })
})

describe('calculateBooking', () => {
  const basePrice = 2800

  it('無此日期', () => {
    const result = calculateBooking({ checkIn: '2026-02-30', checkOut: '2026-03-01', basePrice })
    expect(result).toMatchObject({ nights: 0, total: 0, error: 'INVALID_DATE' })
  })

  it('入住日期早於當日', () => {
    const result = calculateBooking({
      checkIn: '2026-02-28',
      checkOut: '2026-03-02',
      today: '2026-03-01',
      basePrice,
    })
    expect(result).toMatchObject({ nights: 0, total: 0, error: 'PAST_DATE' })
  })

  it('入住日期等於當日', () => {
    const result = calculateBooking({
      checkIn: '2026-03-01',
      checkOut: '2026-03-02',
      today: '2026-03-01',
      basePrice,
    })
    expect(result).toMatchObject({ nights: 1, total: 2800, error: null })
  })

  it('入住日期格式錯誤', () => {
    const result = calculateBooking({ checkIn: 'xyz', checkOut: '2026-11-24', basePrice })
    expect(result).toMatchObject({ nights: 0, total: 0, error: 'INVALID_DATE' })
  })

  it('退房日期格式錯誤', () => {
    const result = calculateBooking({ checkIn: '2026-11-01', checkOut: 'xyz', basePrice })
    expect(result).toMatchObject({ nights: 0, total: 0, error: 'INVALID_DATE' })
  })

  it('平日住一晚：不加價', () => {
    const result = calculateBooking({ checkIn: '2026-11-23', checkOut: '2026-11-24', basePrice })
    expect(result).toMatchObject({ nights: 1, total: 2800, error: null })
  })

  it('週五住一晚：加價 20%', () => {
    const result = calculateBooking({ checkIn: '2026-11-27', checkOut: '2026-11-28', basePrice })
    expect(result).toMatchObject({ nights: 1, total: 3360, error: null })
    expect(result.weekendNights).toBe(1)
  })

  it('週五加週六：兩晚都加價', () => {
    const result = calculateBooking({ checkIn: '2026-11-27', checkOut: '2026-11-29', basePrice })
    expect(result).toMatchObject({ nights: 2, total: 6720 })
  })

  it('週四到週日：只有週五、週六加價', () => {
    const result = calculateBooking({ checkIn: '2026-11-26', checkOut: '2026-11-29', basePrice })
    expect(result).toMatchObject({ nights: 3, total: 9520 })
    expect(result.weekendNights).toBe(2)
  })

  it('週日住一晚：不加價', () => {
    const result = calculateBooking({ checkIn: '2026-11-29', checkOut: '2026-11-30', basePrice })
    expect(result).toMatchObject({ nights: 1, total: 2800 })
  })

  it('可以跨月、跨年', () => {
    expect(
      calculateBooking({ checkIn: '2026-11-30', checkOut: '2026-12-02', basePrice }),
    ).toMatchObject({ nights: 2, total: 5600 })
    // 2026-12-31 是週四、2027-01-01 是週五
    expect(
      calculateBooking({ checkIn: '2026-12-31', checkOut: '2027-01-02', basePrice: 1000 }),
    ).toMatchObject({ nights: 2, total: 2200 })
  })

  it('每晚加價後四捨五入成整數', () => {
    const result = calculateBooking({
      checkIn: '2026-11-27',
      checkOut: '2026-11-28',
      basePrice: 2999,
    })
    expect(result.total).toBe(3599)
  })

  it('退房不晚於入住：INVALID_RANGE', () => {
    const same = calculateBooking({ checkIn: '2026-11-27', checkOut: '2026-11-27', basePrice })
    const reversed = calculateBooking({ checkIn: '2026-11-28', checkOut: '2026-11-27', basePrice })
    expect(same).toMatchObject({ nights: 0, total: 0, error: 'INVALID_RANGE' })
    expect(reversed).toMatchObject({ nights: 0, total: 0, error: 'INVALID_RANGE' })
  })

  it('沒填日期：MISSING_DATE', () => {
    expect(calculateBooking({ checkIn: '', checkOut: '2026-11-28', basePrice }).error).toBe(
      'MISSING_DATE',
    )
    expect(calculateBooking({ checkIn: '2026-11-27', checkOut: '', basePrice }).error).toBe(
      'MISSING_DATE',
    )
  })
})
