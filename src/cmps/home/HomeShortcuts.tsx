import { CalendarDays, Heart, MessageCircle, UsersRound } from 'lucide-react'
import type { ComponentType } from 'react'
import type { LucideProps } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { HomePageCopy } from '../../data/homePageCopy'

const shortcutIcons: ComponentType<LucideProps>[] = [
  CalendarDays,
  Heart,
  UsersRound,
  MessageCircle,
]
const shortcutLinks = ['#updates', '/yahrzeit', '#about', '/contact']

export function HomeShortcuts({ text }: { text: HomePageCopy }) {
  return (
    <nav className="home-shortcuts content-width" aria-label={text.shortcutsLabel}>
      {text.shortcuts.map((title, index) => {
        const Icon = shortcutIcons[index]
        const href = shortcutLinks[index]
        const content = (
          <>
            <Icon size={25} strokeWidth={1.7} />
            <span>{title}</span>
          </>
        )

        return href.startsWith('/') ? (
          <Link className="shortcut-card" to={href} key={title}>
            {content}
          </Link>
        ) : (
          <a className="shortcut-card" href={href} key={title}>
            {content}
          </a>
        )
      })}
    </nav>
  )
}
