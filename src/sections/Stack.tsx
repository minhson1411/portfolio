import { useEffect, useRef, useState } from 'react'
import { layers } from '../content/skills'
import { SectionHead } from '../components/SectionHead'
import styles from './Stack.module.css'

/**
 * The stack drawn as an actual stack: six glass plates in 3D. The plate for the
 * layer being read slides out as the reader moves down the list.
 */
export function Stack() {
  const list = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (!list.current) return
    const items = Array.from(list.current.children)
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting)
        if (hit) setActive(items.indexOf(hit.target))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    items.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section className={`section ${styles.stack}`} id="stack" aria-labelledby="stack-title">
      <div className="shell">
        <SectionHead title="One system, six layers." id="stack-title">
          Grouped by the part of the system they serve rather than by category.
        </SectionHead>

        <div className={styles.grid}>
          <div className={styles.scene} aria-hidden="true">
            <div className={styles.tower}>
              {layers.map((layer, i) => (
                <div
                  key={layer.id}
                  className={styles.plate}
                  data-active={i === active || undefined}
                  style={{ '--level': layers.length - 1 - i } as React.CSSProperties}
                >
                  {layer.title}
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className={styles.legend}>
              <span className={styles.dot} aria-hidden="true" />
              Marked items are the ones in daily use.
            </p>
            <ol ref={list}>
              {layers.map((layer, i) => (
                <li key={layer.id} className={styles.layer} data-active={i === active || undefined}>
                  <h3 className={styles.title}>{layer.title}</h3>
                  <p className={styles.caption}>{layer.caption}</p>
                  <ul className="chips">
                    {layer.items.map((item) => (
                      <li key={item.name} className={item.core ? styles.core : undefined}>
                        {item.core && <span className={styles.dot} aria-hidden="true" />}
                        {item.name}
                        {item.core && <span className="sr-only"> (in daily use)</span>}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
