import { writingCategories } from '../../../data/content'
import Eyebrow from '../../ui/Eyebrow/Eyebrow'
import styles from './Writing.module.css'

export default function Writing() {
  return (
    <section id="writing" className={styles.section}>
      <div className={styles.inner}>
        <Eyebrow onDark>Writing &amp; research</Eyebrow>
        <h2 className={styles.heading}>Thinking in public</h2>
        <p className={styles.description}>
          Publications, conference papers, essays, and working ideas on computational learning,
          AI literacy, debugging, design, and teacher development.
        </p>

        <ul className={styles.categoryGrid}>
          {writingCategories.map(({ icon, title, description }) => (
            <li key={title} className={styles.categoryCard}>
              <div className={styles.categoryIcon} aria-hidden="true">{icon}</div>
              <h3 className={styles.categoryTitle}>{title}</h3>
              <p className={styles.categoryDescription}>{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
