import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { MOOD_KEYS, moodStyle } from '../data/moods'
import classicBox from '../assets/images/moods/classic.webp'
import funkyBox from '../assets/images/moods/funky.webp'
import distinctBox from '../assets/images/moods/distinct.webp'
import styles from './Moods.module.css'

const BOXES = { classic: classicBox, funky: funkyBox, distinct: distinctBox }

export default function Moods() {
  const { t } = useLanguage()
  const { title, intro, closing, items, shopCta } = t.moods
  const [lead, ...rest] = intro

  return (
    <section className={styles.moods} aria-labelledby="moods-heading">
      <div className={styles.intro}>
        <h2 id="moods-heading" className={styles.title}>{title}</h2>
        <p className={styles.lead}>{lead}</p>
        <div className={styles.introText}>
          {rest.map((para) => (
            <p key={para}>{para}</p>
          ))}
          <p className={styles.closing}>{closing}</p>
        </div>
      </div>

      <div className={styles.panels}>
        {MOOD_KEYS.map((key) => (
          <article key={key} className={styles.panel} style={moodStyle(key)}>
            <div className={styles.box}>
              <img src={BOXES[key]} alt="" width="800" height="748" className={styles.boxImg} loading="lazy" decoding="async" />
            </div>
            <h3 className={styles.panelTitle}>{items[key].name}</h3>
            <div className={styles.panelText}>
              {items[key].paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            {/* Its ::after covers the whole panel, so the panel is one link */}
            <Link
              to={`/shop#${key}`}
              className={styles.panelLink}
              aria-label={`${shopCta}: ${items[key].name}`}
            >
              {shopCta}
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
