import { Link } from 'react-router-dom'
import { ArrowUpRight } from '@phosphor-icons/react'
import { LOCATIONS } from '../data/locations'
import { useLanguage } from '../context/LanguageContext'
import styles from './VisitStrip.module.css'

// Compact "visit us" block for the bottom of the home page: addresses only,
// no maps or videos (those live on /lokacije).
export default function VisitStrip() {
  const { t } = useLanguage()

  return (
    <section id="posjeti" className={styles.strip} aria-labelledby="visit-strip-heading">
      <div className={styles.intro}>
        <h2 id="visit-strip-heading" className={styles.heading}>
          {t.visit.headingLine1} {t.visit.headingLine2}
        </h2>
        <Link to="/lokacije" className={styles.allLink}>
          {t.visit.allLocations}
        </Link>
      </div>

      <ul className={styles.locations}>
        {LOCATIONS.map((loc) => (
          <li key={loc.name} className={styles.location}>
            <h3 className={styles.name}>{loc.name}</h3>
            <p className={styles.address}>
              {loc.addressLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </p>
            <a
              href={loc.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.mapLink}
            >
              {t.visit.directions}
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
