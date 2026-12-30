import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ServiceRequestForm } from '../cmps/services/ServiceRequestForm'
import type { SiteLanguage } from '../cmps/AppHeader'
import { communityServices } from '../data/services'
import { imageUrl } from '../helper/utils'

const copy = {
  ru: {
    home: 'Главная',
    services: 'Услуги',
    breadcrumbs: 'Навигационная цепочка',
    eyebrow: 'Услуга общины',
    descriptionTitle: 'Описание услуги',
    request: 'Оставить контакты / попросить помощь',
    notFoundTitle: 'Услуга не найдена',
    notFoundLink: 'Вернуться к списку услуг',
  },
  he: {
    home: 'ראשי',
    services: 'שירותי הקהילה',
    breadcrumbs: 'נתיב ניווט',
    eyebrow: 'שירות קהילתי',
    descriptionTitle: 'על השירות',
    request: 'השארת פרטים / בקשת סיוע',
    notFoundTitle: 'השירות לא נמצא',
    notFoundLink: 'חזרה לרשימת השירותים',
  },
} satisfies Record<SiteLanguage, Record<string, string>>

function ServiceDescription({ description }: { description: string }) {
  return (
    <>
      {description.split(/\r?\n/).map((line, index) => {
        const content = line.trim()
        if (!content) return null

        if (content.startsWith('### ')) {
          return <h3 key={`${index}-${content}`}>{content.slice(4)}</h3>
        }

        return <p key={`${index}-${content}`}>{content}</p>
      })}
    </>
  )
}

export function ServiceDetailsPage({ language }: { language: SiteLanguage }) {
  const { serviceId } = useParams()
  const service = communityServices.find((item) => item.id === serviceId)
  const text = copy[language]
  const [isRequestOpen, setIsRequestOpen] = useState(false)

  if (!service) {
    return (
      <div className="page-wrap content-width service-details-page">
        <h1>{text.notFoundTitle}</h1>
        <Link className="page-bottom-link" to="/services">
          {text.notFoundLink} <ArrowRight size={15} />
        </Link>
      </div>
    )
  }

  return (
    <div className="page-wrap content-width service-details-page">
      <nav className="service-breadcrumbs" aria-label={text.breadcrumbs}>
        <ol>
          <li>
            <Link to="/">{text.home}</Link>
          </li>
          <li>
            <Link to="/services">{text.services}</Link>
          </li>
          <li aria-current="page">{service.title[language]}</li>
        </ol>
      </nav>
      <article className="service-detail-hero">
        <div className="service-detail-main">
          <div className="service-detail-title">
            <h1>{service.title[language]}</h1>
          </div>
          <img
            className="service-detail-image"
            src={imageUrl(service.image)}
            alt={service.imageAlt[language]}
          />
        </div>
        <section
          className="service-description"
          aria-labelledby="service-description-title"
        >
          <h2 id="service-description-title">{text.descriptionTitle}</h2>
          <ServiceDescription description={service.description[language]} />
        </section>
      </article>
      <button
        className="service-request-trigger"
        type="button"
        aria-expanded={isRequestOpen}
        aria-controls="service-request-form"
        onClick={() => setIsRequestOpen((open) => !open)}
      >
        {text.request} <ArrowRight size={17} />
      </button>
      <div
        id="service-request-form"
        className="service-request-panel"
        hidden={!isRequestOpen}
      >
        <ServiceRequestForm service={service} language={language} />
      </div>
    </div>
  )
}
