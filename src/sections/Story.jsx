import { Link } from 'react-router-dom'
import styles from './Story.module.css'
import storyVideo from '../assets/videos/coffee-roasting.mp4'
import storyPoster from '../assets/images/coffee-roasting-poster.webp'
import LazyVideo from '../components/LazyVideo'
import { useLanguage } from '../context/LanguageContext'

export default function Story() {
  const { t } = useLanguage()

  return (
    <section className={styles.story}>
      <div className={styles.bg} aria-hidden="true">
        <LazyVideo src={storyVideo} poster={storyPoster} className={styles.bgVideo} />
        <div className={styles.overlay} />
      </div>

      <div className={styles.inner}>
        <div className={styles.textCol}>
          <div className={styles.textContent}>
            <h2 className={styles.heading}>
              {t.story.heading}
            </h2>
            <div className={styles.paragraphs}>
              {t.story.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            <Link to="/philosophy" className={styles.cta}>
              {t.story.cta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
