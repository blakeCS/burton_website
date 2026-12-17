import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar/Navbar'
import Footer from '../../components/layout/Footer/Footer'
import { notes } from '../../data/notes'
import styles from './NotesPage.module.css'

export default function NotesPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = 'Notes — Madeline Burton'
  }, [])

  const published = notes.filter(n => n.href)
  const inProgress = notes.filter(n => !n.href)

  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Working notes</p>
          <h1>Notes from the work.</h1>
          <p className={styles.lede}>
            Ideas I&rsquo;m working through, things I&rsquo;ve noticed, and questions that have
            followed me from one project into another.
          </p>
        </header>

        <ul className={styles.list}>
          {published.map(n => (
            <li key={n.title}>
              <Link to={n.href!} className={styles.row}>
                <span>
                  <span className={styles.title}>{n.title}</span>
                  <span className={styles.desc}>{n.description}</span>
                </span>
                <span className={styles.arrow} aria-hidden="true">↗</span>
              </Link>
            </li>
          ))}
        </ul>

        {inProgress.length > 0 && (
          <section className={styles.progress} aria-labelledby="in-progress">
            <h2 id="in-progress" className={styles.eyebrow}>In progress</h2>
            <ul className={styles.list}>
              {inProgress.map(n => (
                <li key={n.title} className={`${styles.row} ${styles.draft}`}>
                  <span>
                    <span className={styles.title}>{n.title}</span>
                    <span className={styles.desc}>{n.description}</span>
                  </span>
                  <span className={styles.draftTag}>Drafting</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}
