import { speakingEngagements } from '../../../data/content'
import Eyebrow from '../../ui/Eyebrow/Eyebrow'
import styles from './Speaking.module.css'

export default function Speaking() {
  return (
    <section id="speaking" className={styles.section}>
      <div className={styles.inner}>
        <Eyebrow>Speaking &amp; facilitation</Eyebrow>
        <h2 className={styles.heading}>Workshops, conferences, and professional learning</h2>
        <p className={styles.description}>
          I facilitate learning experiences for educators around AI literacy, computational
          thinking, debugging, curriculum design, and equitable CS education.
        </p>

        <div className={styles.engagementBox}>
          <ul className={styles.engagementList}>
            {speakingEngagements.map(({ venue, description }) => (
              <li key={venue}>
                <span className={styles.venue}>{venue}</span>
                {description}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
