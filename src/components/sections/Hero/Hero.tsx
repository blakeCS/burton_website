import { gravityItems } from '../../../data/content'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.section}>
      <div>
        <h1 className={styles.heading}>
          Designing for learning, <em>inquiry,</em> and trust.
        </h1>
        <div className={styles.body}>
          <p className={styles.lead}>
            My work sits at the intersection of{' '}
            <strong>computer science education</strong>, cognitive science, human-centered
            design, and artistic practice. I design learning environments, curriculum systems,
            and professional learning experiences that help people think with more clarity in a
            computational world.
          </p>
          <p className={styles.lead}>
            I am especially interested in how people learn to debug, build systems, and make
            meaning — from early childhood classrooms to teacher education to AI literacy.
          </p>
        </div>
        <div className={styles.buttonRow}>
          <a className={styles.btnPrimary} href="#questions">Start with the questions →</a>
          <a className={styles.btnGhost} href="#about">About &amp; CV</a>
        </div>
      </div>

      <aside className={styles.gravityCard}>
        <p className={styles.eyebrow}>Centers of gravity</p>
        <ul>
          {gravityItems.map(({ botanical, title, description }) => (
            <li key={title} className={styles.gravityItem}>
              <div className={styles.gravityIcon}>
                <img src={botanical} alt="" aria-hidden="true" className={styles.botanicalImg} />
              </div>
              <div>
                <p className={styles.gravityLabel}>{title}</p>
                <p className={styles.gravityDesc}>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </aside>
    </section>
  )
}
