import { BrowserRouter, Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import { CartProvider } from './context/CartContext'
import FloatingNav from './components/FloatingNav'
import CartDrawer from './components/CartDrawer'
import CookieBanner from './components/CookieBanner'
import Footer from './components/Footer'
import PageTransition from './components/PageTransition'
import { lazy, Suspense, useEffect } from 'react'
import Home from './pages/Home'
import { LEGAL_PAGES } from './i18n/legal'
import styles from './App.module.css'

// Sub-pages are split into their own chunks so the home page ships less JS.
// They are prefetched once the browser is idle, so navigation stays instant.
const pageLoaders = {
  philosophy: () => import('./pages/PhilosophyPage'),
  webshop: () => import('./pages/WebshopPage'),
  nar: () => import('./pages/NarPage'),
  product: () => import('./pages/ProductPage'),
  kontakt: () => import('./pages/Kontakt'),
  legal: () => import('./pages/LegalPage'),
  notFound: () => import('./pages/NotFound'),
}
const PhilosophyPage = lazy(pageLoaders.philosophy)
const WebshopPage = lazy(pageLoaders.webshop)
const NarPage = lazy(pageLoaders.nar)
const ProductPage = lazy(pageLoaders.product)
const Kontakt = lazy(pageLoaders.kontakt)
const LegalPage = lazy(pageLoaders.legal)
const NotFound = lazy(pageLoaders.notFound)

function usePrefetchPages() {
  useEffect(() => {
    const prefetch = () => Object.values(pageLoaders).forEach((load) => load())
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(prefetch, { timeout: 4000 })
      return () => window.cancelIdleCallback(id)
    }
    const id = window.setTimeout(prefetch, 2500)
    return () => window.clearTimeout(id)
  }, [])
}

// Keep old /webshop links (shared, indexed) working after the rename to /shop.
function LegacyProductRedirect() {
  const { handle } = useParams()
  return <Navigate to={`/shop/${handle}`} replace />
}

function Pages() {
  const { pathname } = useLocation()

  return (
    <Suspense fallback={null}>
      <div key={pathname} className={styles.page}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/philosophy" element={<PhilosophyPage />} />
          <Route path="/shop" element={<WebshopPage />} />
          <Route path="/shop/:handle" element={<ProductPage />} />
          <Route path="/webshop" element={<Navigate to="/shop" replace />} />
          <Route path="/webshop/:handle" element={<LegacyProductRedirect />} />
          <Route path="/nar" element={<NarPage />} />
          <Route path="/lokacije" element={<Kontakt />} />
          {LEGAL_PAGES.map(({ key, slug }) => (
            <Route key={key} path={slug} element={<LegalPage docKey={key} />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Suspense>
  )
}

export default function App() {
  usePrefetchPages()

  return (
    <BrowserRouter>
      <LanguageProvider>
        <CartProvider>
          <PageTransition>
            <FloatingNav />
            <CartDrawer />
            <div className={styles.content}>
              <Pages />
            </div>
            <Footer />
            <CookieBanner />
          </PageTransition>
        </CartProvider>
      </LanguageProvider>
    </BrowserRouter>
  )
}
