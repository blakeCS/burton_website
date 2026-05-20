import { guidingQuestions } from '../../../data/content'
import Eyebrow from '../../ui/Eyebrow/Eyebrow'
import styles from './Questions.module.css'

export default function Questions() {
  return (
    <section id="questions" className={styles.section}>
      <div className={styles.inner}>
        <div>
          <Eyebrow>Guiding questions</Eyebrow>
          <h2 className={styles.heading}>The questions underneath the work</h2>
          <p className={styles.description}>
            My projects change, but these questions keep showing up. They are the throughline
            across teaching, research-practice partnerships, curriculum design, coaching, and art.
          </p>
        </div>
        <ul className={styles.questionGrid}>
          {guidingQuestions.map((question) => (
            <li key={question} className={styles.questionCard}>
              <p>{question}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
