import '@hebcal/locales/ru'
import { Locale } from '@hebcal/hdate'
import { Location } from '@hebcal/core/dist/esm/location'
import { getSedra } from '@hebcal/core/dist/esm/sedra'
import { Zmanim } from '@hebcal/core/dist/esm/zmanim'

export type CalendarLanguage = 'ru' | 'he'

export type JewishCalendarSummary = {
  date: string
  parshaLine: string
}

export type JewishCalendarPosition = {
  monthKey: string
  day: number
}

const monthKeys = [
  'nissan',
  'iyar',
  'sivan',
  'tamuz',
  'av',
  'elul',
  'tishrei',
  'cheshvan',
  'kislev',
  'teves',
  'shvat',
]

function getTiberiasHebrewDate(now: Date) {
  const tiberias = Location.lookup('Tiberias')!
  return Zmanim.makeSunsetAwareHDate(tiberias, now, false)
}

export function getCurrentJewishCalendarPosition(
  now = new Date(),
): JewishCalendarPosition {
  const today = getTiberiasHebrewDate(now)
  const month = today.getMonth()
  const monthKey =
    month === 12
      ? today.isLeapYear()
        ? 'adar1'
        : 'adar'
      : month === 13
        ? 'adar2'
        : monthKeys[month - 1]

  if (!monthKey) throw new Error(`Unsupported Hebrew month: ${month}`)

  return { monthKey, day: today.getDate() }
}

export function getJewishCalendarSummary(
  language: CalendarLanguage,
  now = new Date(),
): JewishCalendarSummary {
  const today = getTiberiasHebrewDate(now)
  const schedule = getSedra(today.getFullYear(), true).lookup(today)
  const parshaNames = schedule.parsha.map((name) =>
    Locale.gettext(name, language),
  )

  const parshaLabel = language === 'ru' ? 'Недельная глава' : 'פרשת השבוע'
  const holidayLabel = language === 'ru' ? 'Праздничное чтение' : 'קריאת חג'
  const separator = language === 'ru' ? ' и ' : '–'
  const date =
    language === 'ru'
      ? today.render(language).replace(/[.,]/g, '')
      : today.renderGematriya()

  return {
    date: date,
    parshaLine: parshaNames.length
      ? `${parshaLabel}: ${parshaNames.join(separator)}`
      : holidayLabel,
  }
}
