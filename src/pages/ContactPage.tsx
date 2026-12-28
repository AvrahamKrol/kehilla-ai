import { ArrowLeft, ArrowRight, Mail, MapPin, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

export function ContactPage() {
  return (
    <div className="page-wrap content-width">
      <Link to="/" className="back-link"><ArrowLeft size={14} />На главную</Link>
      <div className="page-hero compact-hero contact-hero">
        <span className="eyebrow"><span className="eyebrow-line" />Мы на связи</span>
        <h1>Будем рады<br /><em>услышать вас.</em></h1>
        <p>Контактная информация будет добавлена после согласования с общиной.</p>
      </div>
      <section className="contact-section">
        <div className="section-kicker">Как нас найти</div>
        <div className="contact-grid">
          <article className="contact-card"><div className="contact-icon"><MessageCircle size={19} /></div><span className="contact-label">Связаться</span><h2>Напишите или позвоните</h2><p>Подтверждённый способ связи будет указан здесь.</p><span className="tag">КОНТАКТ ОЖИДАЕТ ПОДТВЕРЖДЕНИЯ</span></article>
          <article className="contact-card contact-card-accent"><div className="contact-icon"><MapPin size={19} /></div><span className="contact-label">Местоположение</span><h2>Тверия, Израиль</h2><p>Точный адрес и информация о посещении будут добавлены после утверждения.</p><span className="tag">АДРЕС НЕ УКАЗАН</span></article>
        </div>
        <div className="contact-note"><Mail size={17} /><p>Если вы хотите добавить или уточнить информацию на сайте, обратитесь к представителю общины.</p></div>
      </section>
      <div className="page-bottom-link"><Link to="/">Вернуться на главную <ArrowRight size={15} /></Link></div>
    </div>
  )
}
