import { useEffect } from 'react'
import Navbar from '../../components/layout/Navbar/Navbar'
import Footer from '../../components/layout/Footer/Footer'
import {
  education,
  experience,
  initiatives,
  papers,
  recognition,
  talks,
  type CvEntry,
} from '../../data/cvContent'
import { principles } from '../../data/designLanguage'
import styles from './AboutPage.module.css'

function CvSection({ label, entries }: { label: string; entries: CvEntry[] }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.label}>{label}</h2>
      <ul className={styles.entries}>
        {entries.map(e => (
          <li key={e.title + e.years} className={styles.entry}>
            <div className={styles.entryMain}>
              <p className={styles.entryTitle}>
                {e.title}
                {e.upcoming && <span className={styles.upcoming}>Upcoming</span>}
              </p>
              {e.org && <p className={styles.entryOrg}>{e.org}</p>}
              {e.note && <p className={styles.entryNote}>{e.note}</p>}
              {e.link && (
                <a className={styles.entryLink} href={e.link.href} target="_blank" rel="noreferrer">
                  {e.link.label}
                </a>
              )}
            </div>
            {e.years && <span className={styles.years}>{e.years}</span>}
          </li>
        ))}
      </ul>
    </section>
  )
}

function CvColumn({ label, entries }: { label: string; entries: CvEntry[] }) {
  return (
    <div>
      <h2 className={styles.colLabel}>{label}</h2>
      <ul className={styles.colList}>
        {entries.map(e => (
          <li key={e.title + e.years}>
            <p className={styles.colTitle}>
              {e.title}
              {e.upcoming && <span className={styles.upcoming}>Upcoming</span>}
            </p>
            {(e.org || e.years) && (
              <p className={styles.colSub}>
                {[e.org, e.years].filter(Boolean).join(' · ')}
              </p>
            )}
            {e.note && <p className={styles.colNote}>{e.note}</p>}
            {e.link && (
              <a className={styles.entryLink} href={e.link.href} target="_blank" rel="noreferrer">
                {e.link.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

function CompactList({ label, entries }: { label: string; entries: CvEntry[] }) {
  return (
    <div className={styles.compact}>
      <h2 className={styles.compactLabel}>{label}</h2>
      <ul>
        {entries.map(e => (
          <li key={e.title}>
            {e.title}
            {e.org && <span className={styles.compactOrg}> · {e.org}</span>}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = 'About — Madeline Burton'
  }, [])

  return (
    <>
      <Navbar />

      <header className={styles.pageHeader}>
        <div className={styles.statement}>
          <p className={styles.eyebrow}>About</p>
          <p className={styles.lede}>
            Observation is a way of bringing attention and respect to the ephemeral: light
            passing through a leaf, the path wind takes through a branch. But recording what I
            observe means making decisions, and those decisions abstract the experience and impose
            an order on it, often before I notice I'm making them. In a cyanotype, my framing can
            make nature look more chaotic than it is, or make my own patterns look like the
            important ones when they are the superficial ones. When I tie markers to branches and
            let the wind draw, I still choose the tree, the paper and the angle. What comes out is
            neither entirely nature's nor entirely mine.
          </p>
          <p className={styles.lede}>
            I work inside that tension between observing something and changing it by observing
            it. A curriculum, a schedule or a coaching cycle is a frame placed over something that
            already has its own patterns: students, teachers, a school. I try to look closely
            enough to see those patterns before I add mine, and to build so the result belongs to
            the people inside it as much as to me.
          </p>
        </div>
        <img src="/Wheat.png" alt="" aria-hidden="true" className={styles.botanical} />
      </header>

      <section className={styles.language} aria-labelledby="design-language">
        <div className={styles.languageHead}>
          <h2 id="design-language" className={styles.label}>Design language</h2>
          <p className={styles.languageIntro}>
            A working draft, after Virgil Abloh&rsquo;s &ldquo;personal design language.&rdquo;
          </p>
        </div>
        <ol className={styles.principles}>
          {principles.map(p => (
            <li key={p.num} className={styles.principle}>
              <span className={styles.num} style={{ color: p.color, borderColor: p.color }}>
                {p.num}
              </span>
              <h3>{p.name}</h3>
              <p>{p.note}</p>
            </li>
          ))}
        </ol>
      </section>

      <main className={styles.cv}>
        <CvSection label="Experience" entries={experience} />
      </main>

      <section className={styles.band}>
        <div className={styles.bandInner}>
          <CvColumn label="Papers" entries={papers} />
          <CvColumn label="Selected talks" entries={talks} />
          <CvColumn label="Initiatives" entries={initiatives} />
        </div>
      </section>

      <div className={styles.closing}>
        <CompactList label="Recognition" entries={recognition} />
        <CompactList label="Education" entries={education} />
      </div>

      <Footer />
    </>
  )
}
