import { useEffect, useRef, useState } from 'react'
import { nav, site } from '../content/site'
import { scrollTo } from '../lib/scroll'
import styles from './Nav.module.css'

export function Nav() {
  const [active, setActive] = useState<string>('top')
  const [condensed, setCondensed] = useState(false)
  const [open, setOpen] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  /* Scrollspy. The previous implementation looked up a nav link per section and
     threw when a section had none; observing the sections directly removes that
     whole class of mismatch. */
  useEffect(() => {
    const sections = nav
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el != null)

    if (!sections.length) return

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] },
    )

    sections.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close on Escape and return focus to the control that opened the panel.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    const main = document.getElementById('main')
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    if (main) main.inert = true
    panel.current?.querySelector('a')?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      if (main) main.inert = false
    }
  }, [open])

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setOpen(false)
    // The open menu makes the page inert, which would swallow the focus below.
    const main = document.getElementById('main')
    if (main) main.inert = false
    history.replaceState(null, '', href)
    scrollTo(href)
    // Move focus to the landing section so keyboard users travel with the page.
    const target = document.querySelector(href)
    if (target instanceof HTMLElement) {
      target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
    }
  }

  return (
    <header className={styles.header}>
      <div className={`glass ${styles.bar}`} data-condensed={condensed || undefined}>
        <a href="#top" className={styles.logo} onClick={(e) => go(e, '#top')}>
          {site.fullName}
        </a>

        <nav className={styles.links} aria-label="Sections">
          <ul className={styles.list}>
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={styles.link}
                  aria-current={active === item.id ? 'true' : undefined}
                  onClick={(e) => go(e, item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={toggle}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="nav-panel"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
          <span className={styles.toggleIcon} data-open={open || undefined} aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </div>

      {open && (
        <div id="nav-panel" ref={panel} className={styles.panel}>
          <ul className={styles.panelList}>
            {nav.map((item) => (
              <li key={item.id}>
                <a href={item.href} onClick={(e) => go(e, item.href)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className={styles.panelFoot}>
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
