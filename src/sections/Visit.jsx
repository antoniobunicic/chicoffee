import { lazy, Suspense } from 'react'
import styles from './Visit.module.css'
import { useLanguage } from '../context/LanguageContext'
import { LOCATIONS } from '../data/locations'

// MapLibre is heavy, so load it only when a map is actually rendered
const LocationMap = lazy(() => import('../components/LocationMap'))

export default function Visit() {
  const { t } = useLanguage()

  return (
    <section id="posjeti" className={styles.visit}>
      <div className={styles.intro}>
        <h1 className={styles.heading}>
          {t.visit.headingLine1}<br /><em>{t.visit.headingLine2}</em>
        </h1>
      </div>

      <div className={styles.locations}>
        {LOCATIONS.map((loc) => (
          <div key={loc.name} className={styles.location}>
            <div className={styles.mapCol}>
              <Suspense fallback={null}>
                <LocationMap position={loc.position} label={`CHI · ${loc.name}`} />
              </Suspense>
            </div>

            <div className={styles.infoCol}>
              <h2 className={styles.locationName}>{loc.name}</h2>

              <div className={styles.detailGroup}>
                <h3 className={styles.detailLabel}>{t.visit.addressLabel}</h3>
                <p className={styles.detailValue}>
                  {loc.addressLines.map((line, i) => (
                    <span key={i}>
                      {line}
                      {i < loc.addressLines.length - 1 && <br />}
                    </span>
                  ))}
                </p>
              </div>

              <a
                href={loc.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mapLink}
              >
                {t.visit.mapLink}
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
