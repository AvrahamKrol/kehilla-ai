import type { FormEvent } from 'react'
import type { SiteLanguage } from '../AppHeader'
import type { CommunityService } from '../../data/services'

const copy = {
  ru: {
    title: 'Заявка на услугу',
    service: 'Услуга',
    name: 'Имя',
    phone: 'Телефон',
    city: 'Город',
    details: 'Дополнительная информация',
    detailsHint: 'Расскажите, какая помощь вам нужна.',
    submit: 'Отправить заявку',
    pending:
      'Форма пока не отправляет заявки. Способ получения обращений ещё не подключён.',
  },
  he: {
    title: 'בקשה לקבלת שירות',
    service: 'השירות',
    name: 'שם',
    phone: 'טלפון',
    city: 'עיר',
    details: 'מידע נוסף',
    detailsHint: 'ספרו לנו איזו עזרה דרושה לכם.',
    submit: 'שליחת בקשה',
    pending: 'הטופס עדיין אינו שולח בקשות. דרך קבלת הפניות עדיין לא חוברה.',
  },
} satisfies Record<SiteLanguage, Record<string, string>>

export function ServiceRequestForm({
  service,
  language,
}: {
  service: CommunityService
  language: SiteLanguage
}) {
  const text = copy[language]

  const preventUnconfiguredSubmission = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  return (
    <form className="service-request-form" onSubmit={preventUnconfiguredSubmission}>
      <h2>{text.title}</h2>
      <div className="service-request-selected">
        <span>{text.service}</span>
        <strong>{service.title[language]}</strong>
      </div>
      <div className="service-request-fields">
        <label>
          <span>{text.name}</span>
          <input autoComplete="name" name="name" required />
        </label>
        <label>
          <span>{text.phone}</span>
          <input
            autoComplete="tel"
            dir="ltr"
            inputMode="tel"
            name="phone"
            required
            type="tel"
          />
        </label>
        <label>
          <span>{text.city}</span>
          <input autoComplete="address-level2" name="city" required />
        </label>
        <label className="service-request-details">
          <span>{text.details}</span>
          <textarea
            name="details"
            placeholder={text.detailsHint}
            rows={4}
          />
        </label>
      </div>
      <button className="service-request-submit" disabled type="submit">
        {text.submit}
      </button>
      <p className="service-request-pending" role="status">
        {text.pending}
      </p>
    </form>
  )
}
