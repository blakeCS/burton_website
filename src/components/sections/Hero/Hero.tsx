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
            I am drawn to invisible patterns; the relationship between wind and branches, a plant
            pressed into paper, the way a student's confusion reveals the structure of an idea.
            My work is an ongoing attempt to give these patterns language and form, and invite
            others to explore with me — and build from — what was always there.
          </p>
          <p className={styles.lead}>
            Design, for me, is an act of listening. Of collecting stories, noticing what's
            underneath them, and building systems that connect and empower the people inside them.
          </p>
        </div>
        <div className={styles.buttonRow}>
          <a className={styles.btnPrimary} href="#questions">Start with the questions →</a>
          <a className={styles.btnGhost} href="#about">About</a>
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
