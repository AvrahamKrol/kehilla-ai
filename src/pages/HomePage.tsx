import {
  ArrowRight,
  CalendarDays,
  Heart,
  MessageCircle,
  UsersRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { announcements } from '../data/announcements'
import { communityServices } from '../data/services'

const shortcuts = [
  { href: '#updates', title: 'Новости и события', icon: CalendarDays },
  { href: '/yahrzeit', title: 'Памятные даты', icon: Heart },
  { href: '#about', title: 'О нашей общине', icon: UsersRound },
  { href: '/contact', title: 'Связаться с нами', icon: MessageCircle },
]

const sampleUpdates = [
  {
    kind: 'Пример · новость',
    title: 'Здесь появится новость общины',
    description: 'Текст будет добавлен после получения и подтверждения информации.',
    date: 'Дата будет указана после подтверждения',
  },
  {
    kind: 'Пример · событие',
    title: 'Здесь появится анонс встречи',
    description: 'Описание, время и место будут опубликованы после согласования.',
    date: 'Дата будет указана после подтверждения',
  },
]

export function HomePage() {
  return (
    <div className="home-page">
      <section className="home-hero content-width" aria-labelledby="home-title">
        <img className="home-hero-image" src="/images/hero-kineret.jpg" alt="" />
        <div className="home-hero-shade" aria-hidden="true" />
        <div className="home-hero-copy">
          <span className="home-overline">Тверия · Израиль</span>
          <h1 id="home-title">Община в Тверии</h1>
          <p>Место, где мы рядом, помним важное и делимся новостями.</p>
          <a className="home-hero-link" href="#about">
            О нашей общине <ArrowRight size={18} />
          </a>
        </div>
        <span className="home-art-caption">Берег Кинерета</span>
      </section>

      <nav className="home-shortcuts content-width" aria-label="Разделы сайта">
        {shortcuts.map(({ href, title, icon: Icon }) => {
          const content = <><Icon size={25} strokeWidth={1.7} /><span>{title}</span></>
          return href.startsWith('/') ? (
            <Link className="shortcut-card" to={href} key={title}>{content}</Link>
          ) : (
            <a className="shortcut-card" href={href} key={title}>{content}</a>
          )
        })}
      </nav>

      <section className="home-updates content-width" id="updates">
        <div className="home-section-title">
          <span className="home-section-overline">Что нового</span>
          <h2>Новости и события</h2>
          <p>Важные сообщения и анонсы общины будут собраны здесь.</p>
        </div>
        <div className="update-cards">
          {(announcements.length ? announcements.map((item) => ({
            kind: 'Община', title: item.title, description: item.description, date: item.dateLabel,
          })) : sampleUpdates).map((item, index) => (
            <article className="update-card" key={`${item.title}-${index}`}>
              <div className="update-art">
                <img
                  src={index % 2 === 0 ? '/images/open-book.jpg' : '/images/community-lecture.jpg'}
                  alt={index % 2 === 0
                    ? 'Страница книги с текстом на иврите, примерное изображение новости'
                    : 'Историческая фотография учителя с учениками, не фото общины'}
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
              <img src="/images/memorial-candle.jpg" alt="Свечи памяти и звезда Давида, иллюстрация памятного раздела" />
            </div>
            <div className="update-card-copy">
              <span className="update-label">Для участников общины</span>
              <h3>Памятные даты</h3>
              <p>Список будет организован по еврейским месяцам после утверждения календарного соглашения.</p>
              <Link className="update-more" to="/yahrzeit">Перейти к списку <ArrowRight size={15} /></Link>
            </div>
          </article>
        </div>
      </section>

      <section className="home-welcome content-width" id="about">
        <div className="welcome-landscape" aria-hidden="true">
          <img src="/images/tiberias-landscape.jpg" alt="" />
        </div>
        <div className="welcome-copy">
          <span className="home-section-overline">Добро пожаловать</span>
          <h2>Рады вам!</h2>
          <p>Мы — небольшая община выходцев из Украины, недавно переехавшая в Тверию. Здесь постепенно появится полезная информация о жизни общины.</p>
          <span className="welcome-note">Название и описание общины ожидают подтверждения</span>
        </div>
        <Link className="welcome-button" to="/contact">Связаться <ArrowRight size={16} /></Link>
      </section>

      <section className="home-services-note content-width" id="community-info">
        <span className="home-services-mark"><UsersRound size={19} /></span>
        <div>
          <h2>Информация об услугах</h2>
          {communityServices.length ? (
            <ul className="home-services-list">
              {communityServices.map((service) => <li key={service.title}><strong>{service.title}</strong> — {service.description}</li>)}
            </ul>
          ) : <p>Список общинных услуг и расписаний появится после согласования.</p>}
        </div>
        {!communityServices.length && <span className="home-pending-label">ОЖИДАЕТ ПОДТВЕРЖДЕНИЯ</span>}
      </section>
    </div>
  )
}
