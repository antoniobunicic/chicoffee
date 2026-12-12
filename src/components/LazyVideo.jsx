import { useEffect, useRef, useState } from 'react'

// Muted, looping background video that only downloads once it is about to
// scroll into view. Until then (and for visitors who prefer reduced motion)
// the poster frame is shown instead.
export default function LazyVideo({ src, poster, rootMargin = '300px', ...rest }) {
  const ref = useRef(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true)
          observer.disconnect()
        }
      },
      { rootMargin },
    )
    // The wrapper, not the video: a video fixed to the screen always counts as in view
    observer.observe(el.parentElement)
    return () => observer.disconnect()
  }, [rootMargin])

  return (
    <video
      ref={ref}
      src={active ? src : undefined}
      poster={poster}
      autoPlay={active}
      preload="none"
      muted
      loop
      playsInline
      {...rest}
    />
  )
}
