import { startTransition, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { useReducedMotion } from 'framer-motion'
import './PageTransition.css'

// Animates page changes with the browser's View Transitions: the new page is uncovered over the
// old one (see PageTransition.css). Browsers without them simply switch pages.
// Everything inside keeps seeing the old location until the switch, so the menu changes with the page.
export default function PageTransition({ children }) {
  const location = useLocation()
  const navigationType = useNavigationType()
  const reduceMotion = useReducedMotion()
  const [shown, setShown] = useState(location)
  const switched = useRef(null) // tells the running view transition that the new page is in place
  const swiped = useRef(false) // the browser already animated this Back/Forward (swipe on iOS)

  // No animation for in-page changes (#hash), redirects and visitors who prefer reduced motion
  const instant =
    location.pathname === shown.pathname ||
    navigationType === 'REPLACE' ||
    reduceMotion ||
    !document.startViewTransition
  if (instant && shown !== location) setShown(location)

  useEffect(() => {
    if (instant) return
    // As a transition, so React keeps the old page until the code of the new one has loaded
    const show = () => startTransition(() => setShown(location))
    if (swiped.current) {
      swiped.current = false
      show()
      return
    }

    document.documentElement.dataset.pageMove = location.pathname === '/' ? 'down' : 'up'
    const transition = document.startViewTransition(() => new Promise((resolve) => {
      switched.current?.()
      switched.current = resolve
      show()
    }))
    transition.ready.catch(() => {}) // rejects when another click cuts the animation short
  }, [instant, location])

  const lastPath = useRef(shown.pathname)
  useLayoutEffect(() => {
    if (lastPath.current === shown.pathname) return
    lastPath.current = shown.pathname
    window.scrollTo({ top: 0, behavior: 'instant' })
    switched.current?.()
    switched.current = null
  }, [shown.pathname])

  // Otherwise Back would first jump the old page to the new page's scroll position. Handed
  // back to the browser on leaving, so a reload still returns to the same spot.
  useEffect(() => {
    const manual = () => { window.history.scrollRestoration = 'manual' }
    const auto = () => { window.history.scrollRestoration = 'auto' }
    const onPopState = (e) => { swiped.current = Boolean(e.hasUAVisualTransition) }
    manual()
    window.addEventListener('pageshow', manual)
    window.addEventListener('pagehide', auto)
    window.addEventListener('popstate', onPopState, true)
    return () => {
      auto()
      window.removeEventListener('pageshow', manual)
      window.removeEventListener('pagehide', auto)
      window.removeEventListener('popstate', onPopState, true)
    }
  }, [])

  return (
    <Routes location={shown}>
      <Route path="*" element={children} />
    </Routes>
  )
}
