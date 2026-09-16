import type { ReactNode } from 'react'
import { Reveal } from './Reveal'
import styles from './SectionHead.module.css'

/**
 * The repeating masthead for every section: index, label, statement.
 * One component keeps the typographic rhythm identical down the page.
 */
export function SectionHead({
  index,
  label,
  title,
  children,
  id,
}: {
  index: string
  label: string
  title: string
  children?: ReactNode
  id?: string
}) {
  return (
    <Reveal className={styles.head}>
      <div className={styles.top}>
        <span className={styles.index}>{index}</span>
        <span className="label">{label}</span>
      </div>
      <h2 id={id} className={`display ${styles.title}`}>
        {title}
      </h2>
      {children ? <div className={styles.body}>{children}</div> : null}
    </Reveal>
  )
}
