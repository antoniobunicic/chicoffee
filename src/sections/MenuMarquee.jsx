import { useRef } from 'react'
import { animate } from 'framer-motion'
import styles from './MenuMarquee.module.css'
import latteArt from '../assets/images/menu/coffee.webp'
import icedCoffee from '../assets/images/menu/iced-coffee-chi-cup.webp'
import icedLatte from '../assets/images/menu/iced-latte-cocoa.webp'
import boxClassic from '../assets/images/menu/coffee-box-colombia.webp'
import boxFunky from '../assets/images/menu/coffee-box-indonesia.webp'
import boxDistinct from '../assets/images/menu/coffee-box-peru.webp'
import espressoCloseup from '../assets/images/marquee/espresso-closeup.webp'
import espressoCup from '../assets/images/marquee/espresso-cup.webp'
import filterServing from '../assets/images/marquee/filter-serving.webp'
import pourOver from '../assets/images/marquee/pour-over.webp'
import dripperDrops from '../assets/images/marquee/dripper-drops.webp'

// Coffee only (no matcha, tea or food), in display order.
const IMAGES = [
  pourOver,
  boxClassic,
  espressoCloseup,
  latteArt,
  filterServing,
  boxFunky,
  icedCoffee,
  dripperDrops,
  boxDistinct,
  espressoCup,
  icedLatte,
]

// Share of the normal speed while the mouse is over the carousel
const HOVER_SPEED = 0.4

export default function MenuMarquee() {
  const trackRef = useRef(null)
  const speedChange = useRef(null)

  // Eases the running CSS animation to a new speed; changing its duration would make it jump
  const easeSpeedTo = (speed) => (event) => {
    if (event.pointerType !== 'mouse') return
    const scroll = trackRef.current.getAnimations()[0]
    if (!scroll) return // none with reduced motion
    speedChange.current?.stop()
    speedChange.current = animate(scroll.playbackRate, speed, {
      duration: 0.6,
      ease: 'easeOut',
      onUpdate: (rate) => {
        scroll.playbackRate = rate
      },
    })
  }

  // Duplicate the set so the track can loop seamlessly
  const loop = [...IMAGES, ...IMAGES]

  return (
    <section
      className={styles.section}
      onPointerEnter={easeSpeedTo(HOVER_SPEED)}
      onPointerLeave={easeSpeedTo(1)}
    >
      <div ref={trackRef} className={styles.track}>
        {loop.map((src, i) => (
          <img key={i} src={src} alt="" className={styles.img} aria-hidden="true" loading="lazy" decoding="async" />
        ))}
      </div>
    </section>
  )
}
