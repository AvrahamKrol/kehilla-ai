import {
  ArrowRight,
  CalendarDays,
  Heart,
  MessageCircle,
  UsersRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { announcements } from '../data/announcements'
// import { communityServices } from '../data/services'
import type { SiteLanguage } from '../cmps/AppHeader'
import { getJewishCalendarSummary } from '../services/jewishCalendar'

const copy = {
  ru: {
    shortcutsLabel: 'Разделы сайта',
    shortcuts: [
      'Новости и события',
      'Памятные даты',
      'О нашей общине',
      'Связаться с нами',
    ],
    heroOverline: 'Тверия · Израиль',
    heroTitle: 'Община в Тверии',
    heroDescription: 'Место, где мы рядом, помним важное и делимся новостями.',
    aboutLink: 'О нашей общине',
    heroImageCaption: 'Берег Кинерета',
    updateOverline: 'Что нового',
    updateTitle: 'Новости и события',
    updateIntro: 'Важные сообщения и анонсы общины будут собраны здесь.',
    sampleUpdates: [
      {
        kind: 'Пример · новость',
        title: 'Здесь появится новость общины',
        description:
          'Текст будет добавлен после получения и подтверждения информации.',
        date: 'Дата будет указана после подтверждения',
      },
      {
        kind: 'Пример · событие',
        title: 'Здесь появится анонс встречи',
        description:
          'Описание, время и место будут опубликованы после согласования.',
        date: 'Дата будет указана после подтверждения',
      },
    ],
    memorialLabel: 'Для участников общины',
    memorialTitle: 'Памятные даты',
    memorialText:
      'Список будет организован по еврейским месяцам после утверждения календарного соглашения.',
    memorialLink: 'Перейти к списку',
    welcomeOverline: 'Добро пожаловать',
    welcomeTitle: 'Рады вам!',
    welcomeText:
      'Мы — небольшая община выходцев из Украины, недавно переехавшая в Тверию. Здесь постепенно появится полезная информация о жизни общины.',
    pendingName: 'Название и описание общины ожидают подтверждения',
    contactLink: 'Связаться',
    servicesTitle: 'Информация об услугах',
    servicesPending:
      'Список общинных услуг и расписаний появится после согласования.',
    pendingLabel: 'ОЖИДАЕТ ПОДТВЕРЖДЕНИЯ',
    newsImageAlt:
      'Страница книги с текстом на иврите, примерное изображение новости',
    eventImageAlt:
      'Историческая фотография учителя с учениками, не фото общины',
    memorialImageAlt:
      'Свечи памяти и звезда Давида, иллюстрация памятного раздела',
  },
  he: {
    shortcutsLabel: 'ניווט באתר',
    shortcuts: [
      'חדשות ואירועים',
      'תאריכי זיכרון',
      'על הקהילה שלנו',
      'יצירת קשר',
    ],
    heroOverline: 'טבריה · ישראל',
    heroTitle: 'קהילה בטבריה',
    heroDescription: 'מקום שבו אנחנו קרובים, זוכרים את החשוב ומשתפים חדשות.',
    aboutLink: 'על הקהילה שלנו',
    heroImageCaption: 'חוף הכנרת',
    updateOverline: 'מה חדש',
    updateTitle: 'חדשות ואירועים',
    updateIntro: 'הודעות חשובות ועדכונים על אירועים קהילתיים יופיעו כאן.',
    sampleUpdates: [
      {
        kind: 'דוגמה · חדשות',
        title: 'כאן תופיע הודעה מהקהילה',
        description: 'הטקסט יתווסף לאחר קבלת המידע ואישורו.',
        date: 'התאריך יפורסם לאחר אישור',
      },
      {
        kind: 'דוגמה · אירוע',
        title: 'כאן יופיע עדכון על מפגש',
        description: 'הפרטים, השעה והמקום יפורסמו לאחר אישור.',
        date: 'התאריך יפורסם לאחר אישור',
      },
    ],
    memorialLabel: 'לחברי הקהילה',
    memorialTitle: 'תאריכי זיכרון',
    memorialText: 'הרשימה תחולק לפי חודשי הלוח העברי לאחר אישור שיטת הלוח.',
    memorialLink: 'לרשימה המלאה',
    welcomeOverline: 'ברוכים הבאים',
    welcomeTitle: 'שמחים שבאתם!',
    welcomeText:
      'אנחנו קהילה קטנה שמקורה באוקראינה ולאחרונה עברה לטבריה. כאן יופיע בהדרגה מידע שימושי על חיי הקהילה.',
    pendingName: 'השם והתיאור הרשמיים ממתינים לאישור',
    contactLink: 'יצירת קשר',
    servicesTitle: 'מידע על שירותי הקהילה',
    servicesPending: 'רשימת השירותים ולוחות הזמנים של הקהילה תופיע לאחר אישור.',
    pendingLabel: 'ממתין לאישור',
    newsImageAlt: 'עמוד ספר עם טקסט בעברית, תמונת דוגמה לחדשות',
    eventImageAlt: 'צילום היסטורי של מורה ותלמידים, לא צילום של הקהילה',
    memorialImageAlt: 'נרות זיכרון ומגן דוד, תמונה להמחשה',
  },
} satisfies Record<
  SiteLanguage,
  {
    shortcutsLabel: string
    shortcuts: string[]
    heroOverline: string
    heroTitle: string
    heroDescription: string
    aboutLink: string
    heroImageCaption: string
    updateOverline: string
    updateTitle: string
    updateIntro: string
    sampleUpdates: {
      kind: string
      title: string
      description: string
      date: string
    }[]
    memorialLabel: string
    memorialTitle: string
    memorialText: string
    memorialLink: string
    welcomeOverline: string
    welcomeTitle: string
    welcomeText: string
    pendingName: string
    contactLink: string
    servicesTitle: string
    servicesPending: string
    pendingLabel: string
    newsImageAlt: string
    eventImageAlt: string
    memorialImageAlt: string
  }
>

const shortcutIcons = [CalendarDays, Heart, UsersRound, MessageCircle]

export function HomePage({ language }: { language: SiteLanguage }) {
  const text = copy[language]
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
      <section className="home-hero content-width" aria-labelledby="home-title">
        <img
          className="home-hero-image"
          src={`${import.meta.env.BASE_URL}images/hero-kineret.jpg`}
          alt=""
        />
        <div className="home-hero-shade" aria-hidden="true" />
        <div className="home-calendar-summary" aria-live="polite">
          <span>{calendar.date}</span>
          <p>{calendar.parshaLine}</p>
        </div>
        <div className="home-hero-copy">
          <span className="home-overline">{text.heroOverline}</span>
          <h1 id="home-title">{text.heroTitle}</h1>
          <p>{text.heroDescription}</p>
          <a className="home-hero-link" href="#about">
            {text.aboutLink} <ArrowRight size={18} />
          </a>
        </div>
        <span className="home-art-caption">{text.heroImageCaption}</span>
      </section>

      <nav
        className="home-shortcuts content-width"
        aria-label={text.shortcutsLabel}
      >
        {text.shortcuts.map((title, index) => {
          const Icon = shortcutIcons[index]
          const href = ['#updates', '/yahrzeit', '#about', '/contact'][index]
          const content = (
            <>
              <Icon size={25} strokeWidth={1.7} />
              <span>{title}</span>
            </>
          )
          return href.startsWith('/') ? (
            <Link className="shortcut-card" to={href} key={title}>
              {content}
            </Link>
          ) : (
            <a className="shortcut-card" href={href} key={title}>
              {content}
            </a>
          )
        })}
      </nav>

      <section className="home-updates content-width" id="updates">
        <div className="home-section-title">
          <span className="home-section-overline">{text.updateOverline}</span>
          <h2>{text.updateTitle}</h2>
          <p>{text.updateIntro}</p>
        </div>
        <div className="update-cards">
          {updates.map((item, index) => (
            <article className="update-card" key={`${item.title}-${index}`}>
              <div className="update-art">
                <img
                  src={
                    index % 2 === 0
                      ? `${import.meta.env.BASE_URL}images/open-book.jpg`
                      : `${import.meta.env.BASE_URL}images/community-lecture.jpg`
                  }
                  alt={index % 2 === 0 ? text.newsImageAlt : text.eventImageAlt}
                />
              </div>
              <div className="update-card-copy">
                <span className="update-label">{item.kind}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="update-date">{item.date}</span>
              </div>
            </article>
          ))}
          <article className="update-card update-card-note">
            <div className="update-art">
              <img
                src={`${import.meta.env.BASE_URL}images/memorial-candle.jpg`}
                alt={text.memorialImageAlt}
              />
            </div>
            <div className="update-card-copy">
              <span className="update-label">{text.memorialLabel}</span>
              <h3>{text.memorialTitle}</h3>
              <p>{text.memorialText}</p>
              <Link className="update-more" to="/yahrzeit">
                {text.memorialLink} <ArrowRight size={15} />
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="home-welcome content-width" id="about">
        <div className="welcome-landscape" aria-hidden="true">
          <img
            src={`${import.meta.env.BASE_URL}images/tiberias-landscape.jpg`}
            alt=""
          />
        </div>
        <div className="welcome-copy">
          <span className="home-section-overline">{text.welcomeOverline}</span>
          <h2>{text.welcomeTitle}</h2>
          <p>{text.welcomeText}</p>
          <span className="welcome-note">{text.pendingName}</span>
        </div>
        <Link className="welcome-button" to="/contact">
          {text.contactLink} <ArrowRight size={16} />
        </Link>
      </section>

      {/* <section className="home-services-note content-width" id="community-info">
        <span className="home-services-mark"><UsersRound size={19} /></span>
        <div>
          <h2>{text.servicesTitle}</h2>
          {language === 'ru' && communityServices.length ? (
            <ul className="home-services-list">
              {communityServices.map((service) => <li key={service.title}><strong>{service.title}</strong> — {service.description}</li>)}
            </ul>
          ) : <p>{text.servicesPending}</p>}
        </div>
        {!(language === 'ru' && communityServices.length) && <span className="home-pending-label">{text.pendingLabel}</span>}
      </section> */}
    </div>
  )
}
