import { ArrowLeft, ArrowRight, CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'
import { yahrzeitMonths } from '../data/yahrzeit'

export function YahrzeitPage() {
  return (
    <div className="page-wrap content-width">
      <Link to="/" className="back-link">
        <ArrowLeft size={14} /> На главную
      </Link>
      <div className="page-hero compact-hero">
        <span className="eyebrow">
          <span className="eyebrow-line" /> Память и уважение
        </span>
        <h1>
          Памятные
          <br />
          <em>даты.</em>
        </h1>
        <p>Памятные даты и события по дням еврейского календаря.</p>
      </div>
      <section className="memorial-section">
        <div className="section-heading memorial-heading">
          <div>
            <div className="section-kicker">Еврейский календарь</div>
            <h2>
              По еврейским
              <br />
              <em>месяцам.</em>
            </h2>
          </div>
          <p>Выберите месяц, чтобы посмотреть памятные даты и события.</p>
        </div>
        <div className="month-list">
          {yahrzeitMonths.map((month) => (
            <details className="month-card" key={month.key}>
              <summary className="month-title">
                <CalendarDays size={18} aria-hidden="true" />
                <h3>{month.name}</h3>
                <span>{month.days.length} дней</span>
              </summary>
              <ol className="hebrew-day-list">
                {month.days.map(({ day, description }) => (
                  <li className="hebrew-day-row" key={day}>
                    <span className="hebrew-day-number">{day}</span>
                    <p>{description ?? '—'}</p>
                  </li>
                ))}
              </ol>
            </details>
          ))}
        </div>
        <div className="notice-box">
          <span className="notice-symbol">i</span>
          <p>
            Здесь собраны календарные заметки по дням месяца. Пустые дни не
            содержат примечаний в исходном списке.
          </p>
        </div>
      </section>
      <div className="page-bottom-link">
        <Link to="/contact">
          Связаться с общиной по вопросам списка <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  )
}
