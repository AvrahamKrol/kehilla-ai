import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { SiteLanguage } from '../cmps/AppHeader'
import { communityServices } from '../data/services'
import { getShortTitle, imageUrl } from '../helper/utils'

const copy = {
  ru: {
    back: 'На главную',
    eyebrow: 'Помощь общины',
    title: 'Услуги',
    listTitle: 'Чем мы можем помочь',
    contact: 'Связаться с общиной',
  },
  he: {
    back: 'לעמוד הראשי',
    eyebrow: 'עזרת הקהילה',
    title: 'שירותי הקהילה',
    listTitle: 'במה נוכל לעזור',
    contact: 'יצירת קשר עם הקהילה',
  },
} satisfies Record<SiteLanguage, Record<string, string>>

export function ServicesPage({ language }: { language: SiteLanguage }) {
  const text = copy[language]

  return (
    <div className="page-wrap content-width services-page">
      <Link to="/" className="back-link">
        <ArrowLeft size={14} /> {text.back}
      </Link>
      <div className="page-hero compact-hero services-hero">
        <span className="eyebrow">
          <span className="eyebrow-line" /> {text.eyebrow}
        </span>
        <h1>{text.title}</h1>
      </div>
      <section className="services-section" aria-labelledby="services-heading">
        <h2 id="services-heading">{text.listTitle}</h2>
        <ol className="services-list">
          {communityServices.map((service) => (
            <li key={service.id}>
              <Link className="service-card" to={`/services/${service.id}`}>
                <img
                  className="service-card-image"
                  src={`${imageUrl(service.image)}`}
                  alt={service.imageAlt[language]}
                />
                <span className="service-card-copy">
                  <span className="service-card-title">
                    {getShortTitle(service.title[language])}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <div className="page-bottom-link">
        <Link to="/contact">
          {text.contact} <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  )
}
