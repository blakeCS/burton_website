import { Link } from 'react-router-dom'
import { cvChips } from '../../../data/content'
import styles from './About.module.css'

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.inner}>
        <div>
          <p className={styles.eyebrow}>About</p>
          <h2 className={styles.heading}>
            Scholar-practitioner · Learning systems designer · Artist
          </h2>
          <ul className={styles.chips}>
            {cvChips.map((chip) => (
              <li key={chip} className={styles.chip}>{chip}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className={styles.bio}>
            Fifteen years building CS programs, coaching educators, designing curriculum, and
            making things by hand. The work has always moved between systems and surfaces —
            between the architecture of how people learn and the texture of what they make.
          </p>
          <div className={styles.actions}>
            <Link className={styles.btnGhost} to="/about">
              Full CV &amp; about →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
