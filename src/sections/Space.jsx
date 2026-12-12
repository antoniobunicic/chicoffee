import { Link } from 'react-router-dom'
import styles from './Space.module.css'
import spaceImg from '../assets/images/concept-store.webp'
import { useLanguage } from '../context/LanguageContext'

export default function Space() {
  const { t } = useLanguage()

  return (
    <section className={styles.space}>
      <div className={styles.inner}>
        <div className={styles.imageCol}>
          <img src={spaceImg} alt={t.space.imageAlt} className={styles.image} loading="lazy" decoding="async" />
        </div>

        <div className={styles.textCol}>
          <h2 className={styles.heading}>{t.space.heading}</h2>
          {t.space.paragraphs.map((para) => (
            <p key={para} className={styles.para}>{para}</p>
          ))}
          <Link to="/lokacije" className={styles.locationsCta}>
            {t.space.locationsCta}
          </Link>
        </div>
      </div>
    </section>
  )
}
