import { projects } from '../../../data/content'
import Eyebrow from '../../ui/Eyebrow/Eyebrow'
import styles from './Work.module.css'

export default function Work() {
  return (
    <section id="work" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.sectionLine} />
        <Eyebrow>Bodies of work</Eyebrow>
        <h2 className={styles.heading}>Projects that connect theory, design, and practice</h2>
        <p className={styles.description}>
          This is not a traditional portfolio. It is a record of recurring problems I keep
          working on from different angles: learning systems, computational thinking, AI
          literacy, professional learning, and design.
        </p>

        <ul className={styles.projectGrid}>
          {projects.map(({ tags, title, description }) => (
            <li key={title} className={styles.projectCard}>
              <div className={styles.tagList}>
                {tags.map((tag) => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
              </div>
              <h3 className={styles.projectTitle}>{title}</h3>
              <p className={styles.projectDescription}>{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
