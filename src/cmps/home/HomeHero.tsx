import { ArrowRight } from 'lucide-react'
import type { HomePageCopy } from '../../data/homePageCopy'
import { imageUrl } from '../../helper/utils'

type Props = {
  text: HomePageCopy
  calendar: { date: string; parshaLine: string }
}

export function HomeHero({ text, calendar }: Props) {
  return (
    <section className="home-hero content-width" aria-labelledby="home-title">
      <img
        className="home-hero-image"
        src={`${imageUrl('hero-kineret.jpg')}`}
        alt=""
      />
      <div className="home-hero-shade" aria-hidden="true" />
      <div className="home-calendar-summary" aria-live="polite">
        <span>{calendar.date}</span>
        <p>{calendar.parshaLine}</p>
      </div>
      <div className="home-hero-copy">
        <span className="home-overline">{text.heroOverline}</span>
        <h1 id="home-title">{text.heroTitle}</h1>
        <p>{text.heroDescription}</p>
        <a className="home-hero-link" href="#about">
          {text.aboutLink} <ArrowRight size={18} />
        </a>
      </div>
      <span className="home-art-caption">{text.heroImageCaption}</span>
    </section>
  )
}
