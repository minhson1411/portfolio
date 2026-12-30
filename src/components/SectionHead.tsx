import type { ReactNode } from 'react'
import { Reveal } from './Reveal'
import styles from './SectionHead.module.css'

export function SectionHead({
  title,
  children,
  id,
}: {
  title: string
  children?: ReactNode
  id: string
}) {
  return (
    <Reveal className={styles.head}>
      <h2 id={id} className={`display ${styles.title}`}>
        {title}
      </h2>
      {children ? <p className={styles.body}>{children}</p> : null}
    </Reveal>
  )
}
