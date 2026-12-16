import styles from './About.module.css'
import { LOGO_LETTERS } from '../data/logoLetters'
import { useLanguage } from '../context/LanguageContext'

export default function About() {
  const { t } = useLanguage()

  return (
    <section id="o-nama" className={styles.about}>
      <div className={styles.bgLogo} aria-hidden="true">
        <svg viewBox="208 436.9 664.6 205" className={styles.logoSvg}>
          <path d={LOGO_LETTERS.C} />
          <path d={LOGO_LETTERS.H} />
          <path d={LOGO_LETTERS.I} />
        </svg>
      </div>
      <div className={styles.text}>
        <h2 className={styles.heading}>{t.about.heading}</h2>
        <p className={styles.body}>{t.about.body}</p>
        <p className={styles.tagline}>{t.about.tagline}</p>
      </div>
    </section>
  )
}
