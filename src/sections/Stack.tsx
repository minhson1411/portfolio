import { layers } from '../content/skills'
import { SectionHead } from '../components/SectionHead'
import { Reveal } from '../components/Reveal'
import styles from './Stack.module.css'

/**
 * The same technologies the previous site listed, arranged as the layers of a
 * production AI system. The ordering is the argument: models are only useful
 * once retrieval, services, data and runtime exist around them.
 */
export function Stack() {
  return (
    <section className={`section ${styles.stack}`} id="stack" aria-labelledby="stack-title">
      <div className="shell">
        <SectionHead index="03" label="Stack" title="One system, six layers." id="stack-title">
          Grouped by the part of the system they serve rather than by category.
        </SectionHead>

        <p className={styles.legend}>
          <span className={styles.legendKey} aria-hidden="true" />
          Marked items are the ones in daily use.
        </p>

        <ol className={styles.layers}>
          {layers.map((layer) => (
            <li key={layer.id}>
              <Reveal className={styles.layer} y={22}>
                <div className={styles.head}>
                  <span className={styles.index}>{layer.index}</span>
                  <div>
                    <h3 className={styles.title}>{layer.title}</h3>
                    <p className={styles.caption}>{layer.caption}</p>
                  </div>
                </div>
                <ul className={styles.items}>
                  {layer.items.map((item) => (
                    <li key={item.name} className={styles.item} data-core={item.core || undefined}>
                      {item.core && <span className={styles.coreDot} aria-hidden="true" />}
                      {item.name}
                      {item.core && <span className="sr-only"> (in daily use)</span>}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
