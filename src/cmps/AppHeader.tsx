import { useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Heart, Languages, Menu } from 'lucide-react'

export type SiteLanguage = 'ru' | 'he'

type AppHeaderProps = {
  language: SiteLanguage
  onLanguageChange: (language: SiteLanguage) => void
  showLanguageSwitch: boolean
}

export function AppHeader({
  language,
  onLanguageChange,
  showLanguageSwitch,
}: AppHeaderProps) {
  const mobileMenuRef = useRef<HTMLDetailsElement>(null)
  const isHebrew = language === 'he'
  const navigation = isHebrew
    ? [
        { to: '/', label: 'ראשי', end: true },
        { to: '/yahrzeit', label: 'תאריכי זיכרון' },
        { to: '/services', label: 'שירותים' },
        { to: '/contact', label: 'יצירת קשר' },
      ]
    : [
        { to: '/', label: 'Главная', end: true },
        { to: '/yahrzeit', label: 'Памятные даты' },
        { to: '/services', label: 'Услуги' },
        { to: '/contact', label: 'Контакты' },
      ]

  useEffect(() => {
    const closeOnOutsidePointer = (event: PointerEvent) => {
      const menu = mobileMenuRef.current
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) {
        menu.open = false
      }
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      const menu = mobileMenuRef.current
      if (event.key === 'Escape' && menu?.open) {
        menu.open = false
        menu.querySelector<HTMLElement>('summary')?.focus()
      }
    }

    document.addEventListener('pointerdown', closeOnOutsidePointer)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePointer)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [])

  const closeMobileMenu = () => {
    if (mobileMenuRef.current) mobileMenuRef.current.open = false
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link
          to="/"
          className="brand"
          aria-label={
            isHebrew ? 'הקהילה שלנו בטבריה — ראשי' : 'Община в Тверии — главная'
          }
        >
          <span className="brand-mark">
            <Heart size={17} strokeWidth={1.7} />
          </span>
          <span className="brand-name">
            {isHebrew ? 'הקהילה שלנו' : 'Наша община'}
            <span>{isHebrew ? 'טבריה' : 'Тверия'}</span>
          </span>
        </Link>
        <nav
          className="desktop-nav"
          aria-label={isHebrew ? 'ניווט ראשי' : 'Основная навигация'}
        >
          {navigation.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              {label}
            </NavLink>
          ))}
          {showLanguageSwitch && (
            <button
              className="language-switch desktop-language-switch"
              type="button"
              onClick={() => onLanguageChange(isHebrew ? 'ru' : 'he')}
              aria-label={isHebrew ? 'מעבר לרוסית' : 'Переключить язык на иврит'}
              title={isHebrew ? 'Русский' : 'עברית'}
            >
              <Languages size={18} strokeWidth={1.8} />
              <span>{isHebrew ? 'RU' : 'HE'}</span>
            </button>
          )}
        </nav>
        <details className="mobile-menu" ref={mobileMenuRef}>
          <summary aria-label={isHebrew ? 'פתיחת התפריט' : 'Открыть меню'}>
            <Menu size={22} />
          </summary>
          <nav aria-label={isHebrew ? 'ניווט לנייד' : 'Мобильная навигация'}>
            {showLanguageSwitch && (
              <button
                className="language-switch mobile-language-switch"
                type="button"
                onClick={() => {
                  onLanguageChange(isHebrew ? 'ru' : 'he')
                  closeMobileMenu()
                }}
                aria-label={
                  isHebrew ? 'מעבר לרוסית' : 'Переключить язык на иврит'
                }
                title={isHebrew ? 'Русский' : 'עברית'}
              >
                <Languages size={18} strokeWidth={1.8} />
                <span>{isHebrew ? 'RU' : 'HE'}</span>
              </button>
            )}
            {navigation.map(({ to, label, end }) => (
              <NavLink key={to} to={to} end={end} onClick={closeMobileMenu}>
                {label}
              </NavLink>
            ))}
          </nav>
        </details>
      </div>
    </header>
  )
}
