import { guidingQuestions } from '../../../data/content'
import styles from './Questions.module.css'

export default function Questions() {
  return (
    <section id="questions" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Guiding questions</p>
            <h2 className={styles.heading}>The questions underneath the work</h2>
          </div>
          <p className={styles.description}>
            My projects change; these questions keep showing up. They are the throughline across
            teaching, curriculum design, coaching, research-practice partnerships, and art.
          </p>
        </div>

        <ul className={styles.grid}>
          {guidingQuestions.map(({ num, text }) => (
            <li key={num} className={styles.cell}>
              <p className={styles.num}>{num}</p>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
