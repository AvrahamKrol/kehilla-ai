import { HomeHero } from '../cmps/home/HomeHero'
import { HomeShortcuts } from '../cmps/home/HomeShortcuts'
import { HomeUpdates } from '../cmps/home/HomeUpdates'
import { HomeWelcome } from '../cmps/home/HomeWelcome'
import { announcements } from '../data/announcements'
import { homePageCopy } from '../data/homePageCopy'
import type { SiteLanguage } from '../cmps/AppHeader'
import { getJewishCalendarSummary } from '../services/jewishCalendar'

export function HomePage({ language }: { language: SiteLanguage }) {
  const text = homePageCopy[language]
  const calendar = getJewishCalendarSummary(language)
  const updates =
    language === 'ru' && announcements.length
      ? announcements.map((item) => ({
          kind: 'Община',
          title: item.title,
          description: item.description,
          date: item.dateLabel,
        }))
      : text.sampleUpdates

  return (
    <div className="home-page">
      <HomeHero text={text} calendar={calendar} />
      <HomeShortcuts text={text} />
      <HomeUpdates text={text} updates={updates} />
      <HomeWelcome text={text} />
    </div>
  )
}
