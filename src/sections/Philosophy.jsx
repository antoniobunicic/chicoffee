import { Link } from 'react-router-dom'
import Moods from './Moods'
import styles from './Philosophy.module.css'
import { useLanguage } from '../context/LanguageContext'
import coverImg from '../assets/images/philosophy/pour-over-brewing.webp'
import craftImg from '../assets/images/philosophy/espresso-extraction.webp'
import drippersImg from '../assets/images/philosophy/pour-over-drippers.webp'
import shopImg from '../assets/images/coffee-boxes-table.webp'
import locationsImg from '../assets/images/hero.webp'

function ArrowIcon() {
  return (
    <svg width="40" height="24" viewBox="0 0 40 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M0 12h38M28 2l10 10-10 10" />
    </svg>
  )
}

export default function Philosophy() {
  const { t } = useLanguage()
  const [approach, ...details] = t.philosophy.paragraphs

  const tiles = [
    { to: '/shop', img: shopImg, eyebrow: t.nav.shop, label: t.hero.shopCta },
    { to: '/lokacije', img: locationsImg, eyebrow: t.nav.kontakt, label: t.space.locationsCta },
  ]

  return (
    <>
      <header className={styles.hero}>
        <img src={coverImg} alt="" className={styles.heroBg} />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <p className={styles.kicker}>{t.philosophy.kicker}</p>
          <h1 className={styles.title}>{t.philosophy.motto}</h1>
        </div>
      </header>

      <section className={styles.about} aria-label={t.philosophy.aboutTitle}>
        <div className={styles.opening}>
          <p className={styles.lead}>{t.philosophy.lead}</p>
          <p className={styles.approach}>{approach}</p>
        </div>

        <div className={styles.craft}>
          <img src={craftImg} alt="" className={styles.craftImg} loading="lazy" decoding="async" />
          <div className={styles.craftText}>
            {details.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </div>

        <img src={drippersImg} alt="" width="2560" height="1707" className={styles.wideImg} loading="lazy" decoding="async" />
      </section>

      <Moods />

      <p className={styles.statement}>{t.philosophy.closing}</p>

      <nav className={styles.tiles} aria-label={t.philosophy.kicker}>
        {tiles.map(({ to, img, eyebrow, label }) => (
          <Link key={to} to={to} className={styles.tile}>
            <img src={img} alt="" className={styles.tileImg} />
            <span className={styles.tileShade} aria-hidden="true" />
            <span className={styles.tileContent}>
              <span className={styles.tileText}>
                <span className={styles.tileEyebrow}>{eyebrow}</span>
                <span className={styles.tileLabel}>{label}</span>
              </span>
              <ArrowIcon />
            </span>
          </Link>
        ))}
      </nav>
    </>
  )
}
