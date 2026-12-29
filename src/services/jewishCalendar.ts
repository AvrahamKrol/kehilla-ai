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

export function getJewishCalendarSummary(
  language: CalendarLanguage,
  now = new Date(),
): JewishCalendarSummary {
  const tiberias = Location.lookup('Tiberias')!
  const today = Zmanim.makeSunsetAwareHDate(tiberias, now, false)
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
