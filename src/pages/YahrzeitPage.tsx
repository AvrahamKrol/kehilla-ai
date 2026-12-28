import { ArrowLeft, ArrowRight, CalendarDays, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { yahrzeitMonths } from '../data/yahrzeit'

export function YahrzeitPage() {
  return (
    <div className="page-wrap content-width">
      <Link to="/" className="back-link"><ArrowLeft size={14} />На главную</Link>
      <div className="page-hero compact-hero">
        <span className="eyebrow"><span className="eyebrow-line" />Память и уважение</span>
        <h1>Памятные<br /><em>даты.</em></h1>
        <p>Список годовщин памяти, сгруппированный по еврейским месяцам.</p>
      </div>
      <section className="memorial-section">
        <div className="section-heading memorial-heading"><div><div className="section-kicker">Список общины</div><h2>По еврейским<br /><em>месяцам.</em></h2></div><p>Имена, даты и календарное соглашение будут добавлены после подтверждения общиной.</p></div>
        {yahrzeitMonths.length ? <div className="month-list">{yahrzeitMonths.map((month) => <article className="month-card" key={month.name}><div className="month-title"><CalendarDays size={18} /><h3>{month.name}</h3><span>{month.count} записей</span></div></article>)}</div> : (
          <article className="month-card month-placeholder">
            <div className="month-title"><CalendarDays size={18} /><h3>Название месяца уточняется</h3><span>Раздел-пример</span></div>
            <div className="month-content"><div className="date-mark"><Heart size={17} /></div><div><strong>Записи пока не добавлены</strong><p>Группировка по еврейским месяцам будет заполнена после утверждения календарной традиции и получения списка.</p></div><span className="tag">ПРИМЕР СТРУКТУРЫ</span></div>
          </article>
        )}
        <div className="notice-box"><span className="notice-symbol">i</span><p>На этой странице пока нет реальных имён или дат. Подача записей и напоминания не входят в текущую версию сайта.</p></div>
      </section>
      <div className="page-bottom-link"><Link to="/contact">Связаться с общиной по вопросам списка <ArrowRight size={15} /></Link></div>
    </div>
  )
}
