import { Link } from 'react-router-dom'

export function AppFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span>Община в Тверии <span className="footer-dot">·</span> Информация для общины</span>
        <div><Link to="/yahrzeit">Памятные даты</Link><Link to="/contact">Контакты</Link></div>
      </div>
    </footer>
  )
}
