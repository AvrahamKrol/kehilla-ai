import { Link } from 'react-router-dom'
import type { SiteLanguage } from './AppHeader'

export function AppFooter({ language }: { language: SiteLanguage }) {
  const isHebrew = language === 'he'
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span>{isHebrew ? 'קהילה בטבריה' : 'Община в Тверии'} <span className="footer-dot">·</span> {isHebrew ? 'מידע לקהילה' : 'Информация для общины'}</span>
        <div>
          <Link to="/yahrzeit">{isHebrew ? 'תאריכי זיכרון' : 'Памятные даты'}</Link>
          <Link to="/services">{isHebrew ? 'שירותים' : 'Услуги'}</Link>
          <Link to="/contact">{isHebrew ? 'יצירת קשר' : 'Контакты'}</Link>
        </div>
      </div>
    </footer>
  )
}
