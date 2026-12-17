import { guidingQuestions } from '../../../data/content'
import styles from './Questions.module.css'

export default function Questions() {
  return (
    <section id="questions" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <div>
            <h2 className={styles.heading}>Guiding Questions</h2>
          </div>
          <p className={styles.description}>
            It is my impulse to try to solve things - looking at situations and trying to make them better... but some questions resist that. And sitting with them turns out to be the point. Here are a few I'm committing to.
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
