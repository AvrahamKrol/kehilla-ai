import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { HomePageCopy } from '../../data/homePageCopy'
import { imageUrl } from '../../helper/utils'

export function HomeWelcome({ text }: { text: HomePageCopy }) {
  return (
    <section className="home-welcome content-width" id="about">
      <div className="welcome-landscape" aria-hidden="true">
        <img src={`${imageUrl('tiberias-landscape.jpg')}`} alt="" />
      </div>
      <div className="welcome-copy">
        <span className="home-section-overline">{text.welcomeOverline}</span>
        <h2>{text.welcomeTitle}</h2>
        <p>{text.welcomeText}</p>
        <span className="welcome-note">{text.pendingName}</span>
      </div>
      <Link className="welcome-button" to="/contact">
        {text.contactLink} <ArrowRight size={16} />
      </Link>
    </section>
  )
}
