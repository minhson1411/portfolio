import { site } from '../content/site'
import { Reveal } from '../components/Reveal'
import { Emphasis } from '../components/Emphasis'
import styles from './Intro.module.css'

/**
 * The previous site's "Welcome" copy, unchanged, given room to breathe.
 */
export function Intro() {
  return (
    <section className={`section ${styles.intro}`} aria-labelledby="intro-title">
      <div className="shell">
        <Reveal className={styles.grid} stagger={0.08}>
          <p className="label">Profile</p>
          <figure className={styles.portrait}>
            <img
              src={site.portrait}
              alt={`Portrait of ${site.name}`}
              width={420}
              height={420}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div className={styles.copy}>
            <h2 id="intro-title" className={`display ${styles.statement}`}>
              AI that is accurate, fast, and reliable at scale.
            </h2>
            {site.intro.map((para, i) => (
              <p key={i} className={styles.para}>
                <Emphasis text={para} />
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
