import { useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight, CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { SiteLanguage } from '../cmps/AppHeader'
import { yahrzeitMonths } from '../data/yahrzeit'
import { getCurrentJewishCalendarPosition } from '../services/jewishCalendar'

const hebrewMonthNames: Record<string, string> = {
  nissan: 'ניסן',
  iyar: 'אייר',
  sivan: 'סיוון',
  tamuz: 'תמוז',
  av: 'אב',
  elul: 'אלול',
  tishrei: 'תשרי',
  cheshvan: 'חשוון',
  kislev: 'כסלו',
  teves: 'טבת',
  shvat: 'שבט',
  adar: 'אדר',
  adar1: 'אדר א׳',
  adar2: 'אדר ב׳',
}

const copy = {
  ru: {
    back: 'На главную',
    eyebrow: 'Память и уважение',
    titleFirst: 'Памятные',
    titleSecond: 'даты.',
    intro: 'Памятные даты и события по дням еврейского календаря.',
    sectionLabel: 'Еврейский календарь',
    sectionTitleFirst: 'По еврейским',
    sectionTitleSecond: 'месяцам.',
    sectionIntro: 'Выберите месяц, чтобы посмотреть памятные даты и события.',
    days: 'дней',
    today: 'Сегодня',
    noDescription: '—',
    notice:
      'Здесь собраны календарные заметки по дням месяца. Пустые дни не содержат примечаний в исходном списке.',
    contact: 'Связаться с общиной по вопросам списка',
  },
  he: {
    back: 'לעמוד הראשי',
    eyebrow: 'זיכרון וכבוד',
    titleFirst: 'תאריכים',
    titleSecond: 'לזיכרון.',
    intro: 'תאריכים ואירועים לפי ימי הלוח העברי.',
    sectionLabel: 'הלוח העברי',
    sectionTitleFirst: 'לפי חודשי',
    sectionTitleSecond: 'הלוח.',
    sectionIntro: 'בחרו חודש כדי לראות תאריכים ואירועים.',
    days: 'ימים',
    today: 'היום',
    noDescription: '—',
    notice: 'הערות לוח השנה מוצגות לפי ימי החודש. ימים ריקים אינם כוללים הערה במקור.',
    contact: 'יצירת קשר עם הקהילה בנוגע לרשימה',
  },
} satisfies Record<SiteLanguage, Record<string, string>>

export function YahrzeitPage({ language }: { language: SiteLanguage }) {
  const text = copy[language]
  const isHebrew = language === 'he'
  const currentDate = getCurrentJewishCalendarPosition()
  const currentDayRef = useRef<HTMLLIElement>(null)

  useEffect(() => {
    const currentDay = currentDayRef.current
    if (!currentDay) return

    const frame = window.requestAnimationFrame(() => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches
      currentDay.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'center',
      })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [currentDate.day, currentDate.monthKey])

  return (
    <div className="page-wrap content-width yahrzeit-page">
      <Link to="/" className="back-link">
        <ArrowLeft size={14} /> {text.back}
      </Link>
      <div className="page-hero compact-hero">
        <span className="eyebrow">
          <span className="eyebrow-line" /> {text.eyebrow}
        </span>
        <h1>
          {text.titleFirst}
          <br />
          <em>{text.titleSecond}</em>
        </h1>
        <p>{text.intro}</p>
      </div>
      <section className="memorial-section">
        <div className="section-heading memorial-heading">
          <div>
            <div className="section-kicker">{text.sectionLabel}</div>
            <h2>
              {text.sectionTitleFirst}
              <br />
              <em>{text.sectionTitleSecond}</em>
            </h2>
          </div>
          <p>{text.sectionIntro}</p>
        </div>
        <div className="month-list">
          {yahrzeitMonths.map((month) => (
            <details
              className={
                month.key === currentDate.monthKey
                  ? 'month-card is-current-month'
                  : 'month-card'
              }
              key={month.key}
              open={month.key === currentDate.monthKey}
            >
              <summary className="month-title">
                <CalendarDays size={18} aria-hidden="true" />
                <h3>{isHebrew ? hebrewMonthNames[month.key] : month.name}</h3>
                <span>
                  {month.days.length} {text.days}
                </span>
              </summary>
              <ol className="hebrew-day-list">
                {month.days.map((dayNote) => (
                  <li
                    className={
                      month.key === currentDate.monthKey &&
                      dayNote.day === currentDate.day
                        ? 'hebrew-day-row is-current-day'
                        : 'hebrew-day-row'
                    }
                    key={dayNote.day}
                    ref={
                      month.key === currentDate.monthKey &&
                      dayNote.day === currentDate.day
                        ? currentDayRef
                        : undefined
                    }
                    aria-current={
                      month.key === currentDate.monthKey &&
                      dayNote.day === currentDate.day
                        ? 'date'
                        : undefined
                    }
                  >
                    <span className="hebrew-day-number">{dayNote.day}</span>
                    <p dir="auto">
                      {month.key === currentDate.monthKey &&
                        dayNote.day === currentDate.day && (
                          <span className="current-day-label">{text.today}</span>
                        )}
                      {(isHebrew
                        ? dayNote.descriptionHe ?? dayNote.description
                        : dayNote.description) ?? text.noDescription}
                      {isHebrew && dayNote.descriptionHeNeedsReview && (
                        <span
                          className="translation-review-label"
                          aria-label="נדרש אימות"
                          title="נדרש אימות"
                        >
                          {' '}
                          לבדיקה
                        </span>
                      )}
                    </p>
                  </li>
                ))}
              </ol>
            </details>
          ))}
        </div>
        <div className="notice-box">
          <span className="notice-symbol">i</span>
          <p>{text.notice}</p>
        </div>
      </section>
      <div className="page-bottom-link">
        <Link to="/contact">
          {text.contact} <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  )
}
