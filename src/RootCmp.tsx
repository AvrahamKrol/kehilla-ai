import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AppFooter } from './cmps/AppFooter'
import { AppHeader, type SiteLanguage } from './cmps/AppHeader'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { ServicesPage } from './pages/ServicesPage'
import { ServiceDetailsPage } from './pages/ServiceDetailsPage'
import { YahrzeitPage } from './pages/YahrzeitPage'

export default function RootCmp() {
  const location = useLocation()
  const [language, setLanguage] = useState<SiteLanguage>('ru')
  const isServicesRoute = location.pathname.startsWith('/services')
  const direction = language === 'he' ? 'rtl' : 'ltr'

  useEffect(() => {
    if (
      location.pathname !== '/' &&
      location.pathname !== '/yahrzeit' &&
      !isServicesRoute &&
      language !== 'ru'
    ) {
      setLanguage('ru')
    }
  }, [language, location.pathname])

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = direction
  }, [direction, language])

  return (
    <div className="site-shell" lang={language} dir={direction}>
      <AppHeader
        language={language}
        onLanguageChange={setLanguage}
        showLanguageSwitch={
          location.pathname === '/' ||
          location.pathname === '/yahrzeit' ||
          isServicesRoute
        }
      />
      <main id="main-content" className="main-content">
        <Routes>
          <Route path="/" element={<HomePage language={language} />} />
          <Route
            path="/yahrzeit"
            element={<YahrzeitPage language={language} />}
          />
          <Route
            path="/services"
            element={<ServicesPage language={language} />}
          />
          <Route
            path="/services/:serviceId"
            element={<ServiceDetailsPage language={language} />}
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage language={language} />} />
        </Routes>
      </main>
      <AppFooter language={language} />
    </div>
  )
}
