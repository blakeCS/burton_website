import { thinkingCategories } from '../../../data/content'
import styles from './Writing.module.css'

export default function Writing() {
  return (
    <section id="thinking" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Thinking in public</p>
            <h2 className={styles.heading}>Writing, research, and working ideas</h2>
          </div>
          <p className={styles.description}>Documentation — notes, artifacts, and arguments.</p>
        </div>

        <ul className={styles.grid}>
          {thinkingCategories.map(({ botanical, title, entries, footerLabel }) => (
            <li key={title} className={styles.category}>
              <div className={styles.categoryHeader}>
                <div className={styles.categoryIcon}>
                  <img src={botanical} alt="" aria-hidden="true" className={styles.botanicalImg} />
                </div>
                <h3 className={styles.categoryTitle}>{title}</h3>
              </div>
              {entries.map(({ label, title: entryTitle }) => (
                <div key={entryTitle} className={styles.entry}>
                  <p className={styles.entryLabel}>{label}</p>
                  <p className={styles.entryTitle}>{entryTitle}</p>
                </div>
              ))}
              <div className={styles.categoryFooter}>
                <a href="#contact">{footerLabel}</a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
