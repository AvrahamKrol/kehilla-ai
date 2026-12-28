import { Route, Routes } from 'react-router-dom'
import { AppFooter } from './cmps/AppFooter'
import { AppHeader } from './cmps/AppHeader'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { YahrzeitPage } from './pages/YahrzeitPage'

export default function RootCmp() {
  return (
    <div className="site-shell">
      <AppHeader />
      <main id="main-content" className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/yahrzeit" element={<YahrzeitPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <AppFooter />
    </div>
  )
}
