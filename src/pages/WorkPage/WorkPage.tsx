import { useEffect, useRef, useState } from 'react'
import Navbar from '../../components/layout/Navbar/Navbar'
import {
  ALL_TAGS,
  FRAGMENT_FALLBACK,
  PROJECTS,
  parseFragmentsCSV,
  type FragmentEntry,
  type Tag,
} from '../../data/workContent'
import styles from './WorkPage.module.css'

// ── Types ──────────────────────────────────────────────────────────────────

interface HighlightState {
  sourceTags: Tag[]
  sourceId: number
}

// ── Helpers ────────────────────────────────────────────────────────────────

const THEME_CLASS: Record<Tag, string> = {
  debugging: styles.tileRelatedDebugging,
  systems:   styles.tileRelatedSystems,
  equity:    styles.tileRelatedEquity,
  making:    styles.tileRelatedMaking,
  listening: styles.tileRelatedListening,
  transfer:  styles.tileRelatedTransfer,
}

function sharedTags(a: Tag[], b: Tag[]): Tag[] {
  const sb = new Set(b)
  return a.filter(t => sb.has(t))
}

function tileClass(projectId: number, projectTags: Tag[], hl: HighlightState | null): string {
  if (!hl) return styles.tile
  if (projectId === hl.sourceId) return `${styles.tile} ${styles.tileSource}`
  const shared = sharedTags(hl.sourceTags, projectTags)
  if (shared.length > 0) return `${styles.tile} ${THEME_CLASS[shared[0]]}`
  return styles.tile
}

// A fixed 2×3 grid with one slot per thread, in ALL_TAGS order. A project's
// threads are filled in their color, so projects can be compared at a glance.
function ThreadSignature({ tags, lit }: { tags: Tag[]; lit: Tag[] }) {
  return (
    <span className={styles.signature} aria-hidden="true">
      {ALL_TAGS.map(tag => (
        <span
          key={tag}
          data-tag={tag}
          className={[
            styles.sigCell,
            tags.includes(tag) ? styles.sigOn : '',
            lit.includes(tag) ? styles.sigLit : '',
          ].join(' ')}
        />
      ))}
    </span>
  )
}

// ── Component ──────────────────────────────────────────────────────────────

export default function WorkPage() {
  const [fragments, setFragments] = useState<FragmentEntry[]>([])
  const [highlight, setHighlight] = useState<HighlightState | null>(null)
  const [activeTheme, setActiveTheme] = useState<Tag | null>(null)
  const [fragPositions, setFragPositions] = useState<Record<number, number>>({})
  const [visibleFrags, setVisibleFrags] = useState<Set<number>>(new Set())
  const [visibleRows, setVisibleRows] = useState<Set<number>>(new Set())

  const headerRef  = useRef<HTMLDivElement>(null)
  const listRef    = useRef<HTMLDivElement>(null)
  const rowRefs    = useRef<(HTMLDivElement | null)[]>([])

  // Load fragments CSV
  useEffect(() => {
    fetch('/fragments.csv')
      .then(r => r.ok ? r.text() : Promise.reject())
      .then(text => setFragments(parseFragmentsCSV(text)))
      .catch(() => setFragments(FRAGMENT_FALLBACK))
  }, [])

  // Entrance animation for page header
  useEffect(() => {
    const timer = setTimeout(() => headerRef.current?.classList.add(styles.visible), 80)
    return () => clearTimeout(timer)
  }, [])

  // Scroll to a specific project (accounting for sticky bars)
  function scrollToProject(id: number) {
    const row = rowRefs.current[id]
    if (!row) return
    const navH   = (document.querySelector('header') as HTMLElement | null)?.offsetHeight ?? 0
    const constH = (document.querySelector('[data-constellation]') as HTMLElement | null)?.offsetHeight ?? 0
    const rowTop = row.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: rowTop - navH - constH - 16, behavior: 'smooth' })
  }

  // On mount, handle deep-link hash (e.g. /work#project-10)
  useEffect(() => {
    const hash = window.location.hash
    if (!hash.startsWith('#project-')) return
    const id = parseInt(hash.replace('#project-', ''))
    if (isNaN(id)) return
    // Make target row immediately visible (skip entrance animation for it)
    setVisibleRows(prev => new Set(prev).add(id))
    setTimeout(() => scrollToProject(id), 200)
  }, [])

  // Entrance animation for project rows — tracked in state so re-renders don't strip the class
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const id = parseInt((e.target as HTMLElement).dataset.id ?? '-1')
          setTimeout(() => setVisibleRows(prev => new Set(prev).add(id)), 50)
          obs.unobserve(e.target)
        }
      })
    }, { threshold: 0.06 })
    rowRefs.current.forEach(r => r && obs.observe(r))
    return () => obs.disconnect()
  }, [])

  // Fragment visibility observer
  useEffect(() => {
    if (fragments.length === 0) return
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        const id = parseInt((e.target as HTMLElement).dataset.id ?? '-1')
        setVisibleFrags(prev => {
          const next = new Set(prev)
          if (e.isIntersecting) next.add(id)
          else next.delete(id)
          return next
        })
      })
    }, { threshold: 0.22 })
    rowRefs.current.forEach(r => r && obs.observe(r))
    return () => obs.disconnect()
  }, [fragments])

  // Fragment positioning
  function positionFragments() {
    if (!listRef.current) return
    const wrapTop = listRef.current.getBoundingClientRect().top + window.scrollY
    const positions: Record<number, number> = {}
    fragments.forEach(f => {
      const row = rowRefs.current[f.id]
      if (!row) return
      const rowTop = row.getBoundingClientRect().top + window.scrollY
      positions[f.id] = rowTop - wrapTop + row.offsetHeight * 0.15 + 30
    })
    setFragPositions(positions)
  }

  useEffect(() => {
    positionFragments()
    window.addEventListener('resize', positionFragments)
    return () => window.removeEventListener('resize', positionFragments)
  }, [fragments])

  // ── Event handlers ────────────────────────────────────────────────────

  function handleTileHover(projectId: number, tags: Tag[]) {
    setHighlight({ sourceId: projectId, sourceTags: tags })
  }

  function handleTileClick(projectId: number) {
    scrollToProject(projectId)
    const row = rowRefs.current[projectId]
    if (!row) return
    setTimeout(() => {
      row.classList.remove(styles.pulse)
      void row.offsetWidth
      row.classList.add(styles.pulse)
      setTimeout(() => row.classList.remove(styles.pulse), 1500)
    }, 400)
  }

  function handleLegendClick(theme: Tag) {
    if (activeTheme === theme) {
      setActiveTheme(null)
      setHighlight(null)
    } else {
      setActiveTheme(theme)
      setHighlight({ sourceTags: [theme], sourceId: -1 })
    }
  }

  function clearHighlight() {
    if (!activeTheme) setHighlight(null)
  }

  // ── Render ────────────────────────────────────────────────────────────

  return (
    <>
      <Navbar />

      {/* Page header */}
      <div className={styles.pageHeader} ref={headerRef}>
        <div className={styles.eyebrow}>Bodies of work</div>
        <h1>Projects that connect theory, <em>design,</em> and practice</h1>
      </div>

      {/* Constellation */}
      <div className={styles.constellationWrap} data-constellation>
        <div className={styles.constellationInner}>
          <div className={styles.constellationHeader}>
            <span className={styles.constellationEyebrow}>Filter</span>
            <div className={styles.themeLegend}>
              {ALL_TAGS.map(theme => (
                <button
                  key={theme}
                  className={`${styles.legendPill} ${activeTheme && activeTheme !== theme ? styles.dimmed : ''}`}
                  data-theme={theme}
                  onClick={() => handleLegendClick(theme)}
                >
                  {theme.charAt(0).toUpperCase() + theme.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div
            className={styles.constellationGrid}
            onMouseLeave={clearHighlight}
          >
            {PROJECTS.map(p => (
              <div
                key={p.id}
                className={tileClass(p.id, p.tags, highlight)}
                onMouseEnter={() => handleTileHover(p.id, p.tags)}
                onClick={() => handleTileClick(p.id)}
              >
                <div className={styles.tileTitle}>{p.title}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <main>
        <div className={styles.divider}><hr /></div>

        {/* Project list */}
        <div
          className={styles.listWrap}
          ref={listRef}
          onMouseLeave={clearHighlight}
        >
          {PROJECTS.map((p, i) => {
            const isSource = highlight?.sourceId === p.id
            const shared   = highlight ? sharedTags(highlight.sourceTags, p.tags) : []

            return (
              <div
                key={p.id}
                className={[
                  styles.projectRow,
                  visibleRows.has(p.id) ? styles.visible : '',
                  isSource ? styles.rowSource : '',
                ].join(' ')}
                id={`project-${p.id}`}
                ref={el => { rowRefs.current[i] = el }}
                data-id={p.id}
                onMouseEnter={() => handleTileHover(p.id, p.tags)}
              >
                <div className={styles.projectIndex}>
                  <span>{p.index}</span>
                  <ThreadSignature tags={p.tags} lit={shared} />
                </div>
                <div className={styles.projectContent}>
                  <div className={styles.projectHead}>
                    <h2>{p.title}</h2>
                    <span className={styles.status}>{p.status}</span>
                  </div>
                  <p>{p.description}</p>
                  <p className={styles.threads}>
                    Threads:{' '}
                    {p.tags.map((tag, j) => (
                      <span key={tag}>
                        <span
                          className={`${styles.threadName} ${shared.includes(tag) ? styles.lit : ''}`}
                          data-tag={tag}
                        >
                          {tag.charAt(0).toUpperCase() + tag.slice(1)}
                        </span>
                        {j < p.tags.length - 1 ? ', ' : ''}
                      </span>
                    ))}
                  </p>
                </div>
              </div>
            )
          })}

          {/* Fragments */}
          {fragments.map(f => {
            const isVisible = visibleFrags.has(f.id)
            const top = fragPositions[f.id]
            if (top === undefined) return null
            return (
              <div
                key={f.id}
                className={`${styles.fragment} ${f.side === 'right' ? styles.fragmentRight : styles.fragmentLeft} ${isVisible ? styles.visible : ''}`}
                style={{ top }}
              >
                <div className={styles.fragmentInner}>
                  <div className={styles.fragmentLabel}>{f.label}</div>
                  <p className={styles.fragmentText}>{f.text}</p>
                  {f.attr && <div className={styles.fragmentAttr}>— {f.attr}</div>}
                </div>
              </div>
            )
          })}
        </div>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerEyebrow}>Back to start</div>
        <h2>Designing for learning, inquiry, and trust.</h2>
        <p>Questions, collaborations, and conversations welcome.</p>
        <a className={styles.btnFooter} href="/">← Home</a>
      </footer>
    </>
  )
}
