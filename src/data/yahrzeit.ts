import calendarDays from './hebrewCalendarDays.json'

export type HebrewCalendarDay = {
  day: number
  description: string | null
}

export type YahrzeitMonth = {
  key: string
  name: string
  days: HebrewCalendarDay[]
}

export const yahrzeitMonths: YahrzeitMonth[] = Object.entries(calendarDays).map(
  ([key, month]) => ({ key, ...month }),
)
