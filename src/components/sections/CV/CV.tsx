import { cvHighlights } from '../../../data/content'
import Eyebrow from '../../ui/Eyebrow/Eyebrow'
import styles from './CV.module.css'

export default function CV() {
  return (
    <section id="cv" className={styles.section}>
      <div className={styles.inner}>
        <Eyebrow>Academic CV context</Eyebrow>
        <h2 className={styles.heading}>
          A bridge between practice, scholarship, and design
        </h2>
        <p className={styles.description}>
          The formal CV belongs here, but it should not carry the whole story alone. This site
          gives context for the throughline behind publications, presentations, teaching,
          leadership, and collaborations.
        </p>

        <ul className={styles.highlightGrid}>
          {cvHighlights.map(({ label, value }) => (
            <li key={label} className={styles.highlightCard}>
              <p className={styles.highlightLabel}>{label}</p>
              <p className={styles.highlightValue}>{value}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
