import { Link } from 'react-router-dom'
import { projects } from '../../../data/content'
import styles from './Work.module.css'

export default function Work() {
  return (
    <section id="work" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Bodies of work</p>
        <div className={styles.header}>
          <h2 className={styles.heading}>Projects that connect theory, design, and practice</h2>
          <p className={styles.description}>
            Not a traditional portfolio — a record of recurring problems worked from different
            angles: learning systems, computational thinking, AI literacy, professional learning,
            and design.
          </p>
        </div>

        <ul className={styles.grid}>
          {projects.map(({ tags, title, description, featured, workPageId }) => (
            <li key={title} className={featured ? styles.featuredCell : ''}>
              <Link
                to={`/work#project-${workPageId}`}
                className={`${styles.card} ${featured ? styles.featured : ''}`}
              >
                <p className={styles.tag}>{tags.join(' · ')}</p>
                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.cardDescription}>{description}</p>
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.more}>
          <Link to="/work" className={styles.moreLink}>View all work →</Link>
        </div>
      </div>
    </section>
  )
}
