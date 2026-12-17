import { useLocation, Link } from 'react-router-dom'
import { SHOW_NOTES } from '../../../data/notes'
import styles from './Navbar.module.css'

const NAV_ITEMS = [
  { label: 'Questions',         sectionHash: '#questions' },
  { label: 'Work',              href: '/work' },
  { label: 'Notes',             href: '/notes' },
  { label: 'About',             href: '/about' },
  { label: 'Contact',           sectionHash: '#contact' },
] as const

export default function Navbar() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  // Section anchor links go to the hash directly on home, or to /#hash from other pages
  function sectionHref(hash: string) {
    return isHome ? hash : `/${hash}`
  }

  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <Link to="/" className={styles.name}>
          Madeline Burton <span className={styles.nameSubtitle}>— learning systems designer</span>
        </Link>
        <nav className={styles.nav}>
          {NAV_ITEMS.filter(item => SHOW_NOTES || item.label !== 'Notes').map(item => {
            if ('href' in item) {
              const active = pathname === item.href || pathname.startsWith(item.href + '/')
              return (
                <Link
                  key={item.label}
                  to={item.href}
                  className={active ? styles.active : undefined}
                >
                  {item.label}
                </Link>
              )
            }
            return (
              <a key={item.label} href={sectionHref(item.sectionHash)}>
                {item.label}
              </a>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
