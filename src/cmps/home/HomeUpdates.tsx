import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { HomePageCopy } from '../../data/homePageCopy'

type Update = { kind: string; title: string; description: string; date: string }

export function HomeUpdates({
  text,
  updates,
}: {
  text: HomePageCopy
  updates: Update[]
}) {
  return (
    <section className="home-updates content-width" id="updates">
      <div className="home-section-title">
        <span className="home-section-overline">{text.updateOverline}</span>
        <h2>{text.updateTitle}</h2>
        <p>{text.updateIntro}</p>
      </div>
      <div className="update-cards">
        {updates.map((item, index) => (
          <article className="update-card" key={`${item.title}-${index}`}>
            <div className="update-art">
              <img
                src={
                  index % 2 === 0
                    ? `${import.meta.env.BASE_URL}images/open-book.jpg`
                    : `${import.meta.env.BASE_URL}images/community-lecture.jpg`
                }
                alt={index % 2 === 0 ? text.newsImageAlt : text.eventImageAlt}
              />
            </div>
            <div className="update-card-copy">
              <span className="update-label">{item.kind}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="update-date">{item.date}</span>
            </div>
          </article>
        ))}
        <article className="update-card update-card-note">
          <div className="update-art">
            <img
              src={`${import.meta.env.BASE_URL}images/memorial-candle.jpg`}
              alt={text.memorialImageAlt}
            />
          </div>
          <div className="update-card-copy">
            <span className="update-label">{text.memorialLabel}</span>
            <h3>{text.memorialTitle}</h3>
            <p>{text.memorialText}</p>
            <Link className="update-more" to="/yahrzeit">
              {text.memorialLink} <ArrowRight size={15} />
            </Link>
          </div>
        </article>
      </div>
    </section>
  )
}
