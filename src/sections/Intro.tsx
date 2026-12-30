import { site } from '../content/site'
import { Reveal } from '../components/Reveal'
import { Emphasis } from '../components/Emphasis'
import styles from './Intro.module.css'

export function Intro() {
  return (
    <section className={`section ${styles.intro}`} aria-labelledby="intro-title">
      <div className={`shell ${styles.grid}`}>
        <Reveal>
          <h2 id="intro-title" className={`display ${styles.statement}`}>
            AI that is accurate, fast, and reliable at scale.
          </h2>
        </Reveal>
        <Reveal className={`glass ${styles.copy}`} delay={0.1}>
          {site.intro.map((para, i) => (
            <p key={i}>
              <Emphasis text={para} />
            </p>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
