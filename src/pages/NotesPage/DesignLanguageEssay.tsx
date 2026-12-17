import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar/Navbar'
import Footer from '../../components/layout/Footer/Footer'
import { principles } from '../../data/designLanguage'
import styles from './NotesPage.module.css'

export default function DesignLanguageEssay() {
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = 'A working design language — Madeline Burton'
  }, [])

  return (
    <>
      <Navbar />
      <main className={styles.essay}>
        <Link to="/notes" className={styles.back}>← Notes</Link>
        <header className={styles.essayHeader}>
          <p className={styles.eyebrow}>Working notes · Draft, December 2026</p>
          <h1>A working design language</h1>
          <p className={styles.lede}>
            I&rsquo;ve been collecting a set of ideas that recur across my work in art, education,
            and computational design. They&rsquo;re provisional, and some are in tension with one
            another.
          </p>
          <p className={styles.lede}>
            The exercise comes from Virgil Abloh, who described a personal design language as a
            short set of working rules that show up across everything someone makes. These are
            mine for now. I expect to revise them.
          </p>
        </header>

        <ol className={styles.principles}>
          {principles.map(p => (
            <li key={p.num} className={styles.principle}>
              <span className={styles.num} style={{ color: p.color, borderColor: p.color }}>
                {p.num}
              </span>
              <div>
                <h2>{p.name}</h2>
                <p>{p.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </main>
      <Footer />
    </>
  )
}
