import { focusAreas } from '../../../data/content'
import Button from '../../ui/Button/Button'
import Eyebrow from '../../ui/Eyebrow/Eyebrow'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div>
          <h1 className={styles.heading}>
            An intellectual home for work about learning, systems, and making.
          </h1>
          <p className={styles.lead}>
            I design learning environments, curriculum systems, and professional learning
            experiences that help people think with more agency in a computational world. My work
            draws from computer science education, cognitive science, human-centered design,
            teacher learning, and artistic practice.
          </p>
          <p className={styles.secondary}>
            I am especially interested in how people learn to debug, design, notice patterns,
            build systems, and make meaning across fields — from early childhood classrooms to
            teacher education to AI literacy.
          </p>
          <div className={styles.buttonRow}>
            <Button href="#questions">Start with the questions →</Button>
            <Button href="#cv" variant="secondary">View academic CV</Button>
          </div>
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
