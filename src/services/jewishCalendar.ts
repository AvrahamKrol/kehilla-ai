import '@hebcal/locales/ru'
import { HDate, Locale } from '@hebcal/hdate'
import { getSedra } from '@hebcal/core/dist/esm/sedra'

export type CalendarLanguage = 'ru' | 'he'

export type JewishCalendarSummary = {
  date: string
  parshaLine: string
}

export function getJewishCalendarSummary(
  language: CalendarLanguage,
  today = new HDate(),
): JewishCalendarSummary {
  const schedule = getSedra(today.getFullYear(), true).lookup(today)
  const parshaNames = schedule.parsha.map((name) =>
    Locale.gettext(name, language),
  )

  const parshaLabel = language === 'ru' ? 'Недельная глава' : 'פרשת השבוע'
  const holidayLabel = language === 'ru' ? 'Праздничное чтение' : 'קריאת חג'
  const separator = language === 'ru' ? ' и ' : '–'

  return {
    date: today.render(language),
    parshaLine: parshaNames.length
      ? `${parshaLabel}: ${parshaNames.join(separator)}`
      : holidayLabel,
  }
}
