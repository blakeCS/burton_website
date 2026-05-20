import { focusAreas } from '../../../data/content'
import Eyebrow from '../../ui/Eyebrow/Eyebrow'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div>
          <h1 className={styles.heading}>
            Designing for learning, agency, and inquiry.
          </h1>
          <p className={styles.lead}>
            My work centers on designing learning experiences, curriculum systems, and
            professional learning that help people think with greater agency, curiosity, and
            intentionality. I am especially interested in the intersection between computational
            thinking, human-centered design, pedagogy, and the ways people learn to build, test,
            revise, and make meaning through systems.
          </p>
          <p className={styles.secondary}>
            Much of my work explores what it takes to move beyond surface-level change in
            education: not simply adopting new strategies, but reshaping how teachers interpret
            student thinking and creativity and create space for possibility and joy.
          </p>
          <p className={styles.comingSoon}>
            This site is currently in progress. Over time, it will become a home for projects,
            essays, visual work, and ongoing questions about learning, systems, design, and
            computation.
          </p>
        </div>

        <aside className={styles.card}>
          <Eyebrow>Current center of gravity</Eyebrow>
          <ul className={styles.focusList}>
            {focusAreas.map(({ icon, title, description }) => (
              <li key={title} className={styles.focusItem}>
                <div className={styles.icon} aria-hidden="true">{icon}</div>
                <div>
                  <h3 className={styles.focusTitle}>{title}</h3>
                  <p className={styles.focusDescription}>{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
