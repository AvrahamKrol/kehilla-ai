import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, CalendarDays } from 'lucide-react'
import { gematriya } from '@hebcal/hdate'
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
    monthNavigation: 'Выбрать еврейский месяц',
    days: 'дней',
    today: 'Сегодня',
    todayButton: 'Сегодня',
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
    monthNavigation: 'בחירת חודש עברי',
    days: 'ימים',
    today: 'היום',
    todayButton: 'היום',
    noDescription: '—',
    notice:
      'הערות לוח השנה מוצגות לפי ימי החודש. ימים ריקים אינם כוללים הערה במקור.',
    contact: 'יצירת קשר עם הקהילה בנוגע לרשימה',
  },
} satisfies Record<SiteLanguage, Record<string, string>>

export function YahrzeitPage({ language }: { language: SiteLanguage }) {
  const text = copy[language]
  const isHebrew = language === 'he'
  const currentDate = getCurrentJewishCalendarPosition()
  const [openMonthKey, setOpenMonthKey] = useState(currentDate.monthKey)
  const [scrollToToday, setScrollToToday] = useState(true)
  const [navigationRequest, setNavigationRequest] = useState(0)
  const [isMonthNavigationSticky, setIsMonthNavigationSticky] = useState(false)
  const [isMonthNavigationHidden, setIsMonthNavigationHidden] = useState(false)
  const monthRefs = useRef(new Map<string, HTMLDetailsElement>())
  const monthNavigationSentinelRef = useRef<HTMLDivElement>(null)
  const lastScrollYRef = useRef(0)
  const currentDayRef = useRef<HTMLLIElement>(null)

  useEffect(() => {
    if (!openMonthKey) return
    const target =
      scrollToToday && openMonthKey === currentDate.monthKey
        ? currentDayRef.current
        : monthRefs.current.get(openMonthKey)
    if (!target) return

    const frame = window.requestAnimationFrame(() => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: scrollToToday ? 'center' : 'start',
      })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [
    currentDate.day,
    currentDate.monthKey,
    navigationRequest,
    openMonthKey,
    scrollToToday,
  ])

  useEffect(() => {
    const sentinel = monthNavigationSentinelRef.current
    if (!sentinel) return

    const observer = new IntersectionObserver(
      ([entry]) => setIsMonthNavigationSticky(!entry.isIntersecting),
      { rootMargin: '-1px 0px 0px 0px' },
    )
    observer.observe(sentinel)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    lastScrollYRef.current = window.scrollY

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const movement = currentScrollY - lastScrollYRef.current
      const isMobile = window.matchMedia('(max-width: 760px)').matches

      if (!isMobile || currentScrollY < 80) {
        setIsMonthNavigationHidden(false)
      } else if (movement > 6) {
        setIsMonthNavigationHidden(true)
      } else if (movement < -6) {
        setIsMonthNavigationHidden(false)
      }

      lastScrollYRef.current = currentScrollY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  const currentMonth = yahrzeitMonths.find(
    (month) => month.key === currentDate.monthKey,
  )
  const currentMonthName = currentMonth
    ? isHebrew
      ? hebrewMonthNames[currentMonth.key]
      : currentMonth.name
    : ''
  const currentDayLabel = isHebrew
    ? gematriya(currentDate.day)
    : currentDate.day

  const goToToday = () => {
    setOpenMonthKey(currentDate.monthKey)
    setScrollToToday(true)
    setNavigationRequest((request) => request + 1)
  }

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
        <div
          className="month-navigation-sentinel"
          ref={monthNavigationSentinelRef}
          aria-hidden="true"
        />
        <div
          className={`month-navigation-shell${isMonthNavigationSticky ? ' is-stuck' : ''}${isMonthNavigationHidden ? ' is-hidden' : ''}`}
        >
          <div className="month-navigation-row">
            <nav className="month-navigation" aria-label={text.monthNavigation}>
              <div>
                {yahrzeitMonths.map((month) => {
                  const monthName = isHebrew
                    ? hebrewMonthNames[month.key]
                    : month.name
                  const isOpen = openMonthKey === month.key

                  return (
                    <button
                      className={
                        isOpen
                          ? 'month-navigation-button is-active'
                          : 'month-navigation-button'
                      }
                      type="button"
                      key={month.key}
                      aria-pressed={isOpen}
                      onClick={() => {
                        setOpenMonthKey(month.key)
                        setScrollToToday(false)
                        setNavigationRequest((request) => request + 1)
                      }}
                    >
                      {monthName}
                    </button>
                  )
                })}
              </div>
            </nav>
            <div className="today-navigation today-navigation-desktop">
              <button
                className="today-navigation-button"
                type="button"
                aria-label={`${text.todayButton}: ${currentDayLabel} ${currentMonthName}`}
                onClick={goToToday}
              >
                <span>{text.todayButton}</span>
              </button>
            </div>
          </div>
        </div>
        <div className="today-navigation today-navigation-mobile">
          <button
            className="today-navigation-button"
            type="button"
            aria-label={`${text.todayButton}: ${currentDayLabel} ${currentMonthName}`}
            onClick={goToToday}
          >
            <span>{text.todayButton}</span>
          </button>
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
              open={month.key === openMonthKey}
              ref={(element) => {
                if (element) monthRefs.current.set(month.key, element)
                else monthRefs.current.delete(month.key)
              }}
            >
              <summary
                className="month-title"
                onClick={(event) => {
                  event.preventDefault()
                  setScrollToToday(false)
                  setOpenMonthKey((current) =>
                    current === month.key ? '' : month.key,
                  )
                  setNavigationRequest((request) => request + 1)
                }}
              >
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
                    <span className="hebrew-day-number">
                      {isHebrew ? gematriya(dayNote.day) : dayNote.day}
                    </span>
                    <p dir="auto">
                      {month.key === currentDate.monthKey &&
                        dayNote.day === currentDate.day && (
                          <span className="current-day-label">
                            {text.today}
                          </span>
                        )}
                      {(isHebrew
                        ? (dayNote.descriptionHe ?? dayNote.description)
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
