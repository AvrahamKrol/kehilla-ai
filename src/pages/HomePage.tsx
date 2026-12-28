import { ArrowDownRight, ArrowRight, CalendarDays, Heart, MapPin, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { announcements } from '../data/announcements'
import { communityServices } from '../data/services'

export function HomePage() {
  return (
    <>
      <section className="hero content-width">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-line" />Добро пожаловать</span>
          <h1>Место, где<br />мы <em>вместе.</em></h1>
          <p className="hero-description">Сайт общины выходцев из Украины, недавно переехавших в Тверию. Здесь собрана важная информация для нашей повседневной жизни.</p>
          <Link to="/contact" className="button button-dark">Связаться с общиной <ArrowRight size={16} /></Link>
        </div>
        <div className="hero-art" aria-label="Декоративная иллюстрация озера и холмов Тверии" role="img">
          <div className="sun" />
          <div className="hill hill-back" />
          <div className="hill hill-front" />
          <div className="lake" />
          <div className="art-caption"><MapPin size={13} /> Тверия, Израиль</div>
          <span className="art-number">01 / 03</span>
        </div>
        <a className="scroll-cue" href="#community"><ArrowDownRight size={15} />Наша община</a>
      </section>

      <section className="community-section" id="community">
        <div className="content-width community-grid">
          <div className="section-kicker">01 <span>О нас</span></div>
          <div className="community-copy">
            <h2>Новая глава<br />в <em>Тверии.</em></h2>
            <p>Мы — небольшая община из Украины, которая недавно обосновалась в Тверии. Официальное название и утверждённое описание общины будут добавлены сюда.</p>
            <span className="pending-note"><span />Текст ожидает подтверждения общины</span>
          </div>
          <div className="community-aside">
            <div className="aside-icon"><UsersRound size={19} /></div>
            <span className="aside-label">Община</span>
            <p>Информация о жизни, встречах и важных датах — в одном месте.</p>
          </div>
        </div>
      </section>

      <section className="services-section content-width">
        <div className="section-heading">
          <div><div className="section-kicker">02 <span>Поддержка</span></div><h2>Чем мы<br /><em>живём.</em></h2></div>
          <p>Полезная информация и услуги общины появятся здесь после согласования.</p>
        </div>
        {communityServices.length ? <div className="service-list">{communityServices.map((service) => <article className="service-card" key={service.title}><h3>{service.title}</h3><p>{service.description}</p></article>)}</div> : (
          <div className="empty-card services-empty"><div className="empty-icon"><Heart size={18} /></div><div><h3>Список услуг готовится</h3><p>Добавим только подтверждённые предложения и расписания.</p></div><span className="tag">ОЖИДАЕТ ИНФОРМАЦИИ</span></div>
        )}
      </section>

      <section className="news-section">
        <div className="content-width">
          <div className="section-heading news-heading">
            <div><div className="section-kicker">03 <span>Обновления</span></div><h2>Новости и<br /><em>события.</em></h2></div>
            <div className="news-intro"><CalendarDays size={20} /><p>Следите за тем, что происходит в общине. Здесь будут опубликованы новости и предстоящие события.</p></div>
          </div>
          {announcements.length ? <div className="announcement-list">{announcements.map((item) => <article key={item.title}><span>{item.dateLabel}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div> : (
            <div className="sample-grid">
              <article className="sample-card"><span className="sample-type">ПРИМЕР · НОВОСТЬ</span><div className="sample-rule" /><h3>Здесь появится важное сообщение</h3><p>Текст новости будет добавлен после получения и подтверждения информации.</p><span className="sample-date">Дата будет указана после подтверждения</span></article>
              <article className="sample-card sample-card-muted"><span className="sample-type">ПРИМЕР · СОБЫТИЕ</span><div className="sample-rule" /><h3>Здесь появится анонс события</h3><p>Описание, время и место будут опубликованы после согласования.</p><span className="sample-date">Дата будет указана после подтверждения</span></article>
            </div>
          )}
          <div className="home-links"><Link to="/yahrzeit">Памятные даты <ArrowRight size={15} /></Link><Link to="/contact">Контактная информация <ArrowRight size={15} /></Link></div>
        </div>
      </section>
    </>
  )
}
