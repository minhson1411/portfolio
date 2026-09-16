import { roles } from '../content/experience'
import { SectionHead } from '../components/SectionHead'
import { Reveal } from '../components/Reveal'
import styles from './Experience.module.css'

/**
 * The full record, unabridged. Every bullet from the previous site is here
 * verbatim — this section is the evidence behind everything else on the page,
 * so nothing is truncated or hidden behind an interaction.
 */
export function Experience() {
  return (
    <section
      className={`section ${styles.experience}`}
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="shell">
        <SectionHead index="02" label="Experience" title="Five years in production." id="experience-title" />

        <ol className={styles.roles}>
          {roles.map((role) => (
            <li key={role.id}>
              <Reveal as="article" className={styles.role} y={24}>
                <div className={styles.aside}>
                  <div className={styles.identity}>
                    <img
                      src={role.logo}
                      alt={`${role.company} logo`}
                      className={styles.logo}
                      width={56}
                      height={56}
                      loading="lazy"
                      decoding="async"
                    />
                    <div>
                      <h3 className={styles.company}>{role.company}</h3>
                      <p className={styles.location}>{role.location}</p>
                    </div>
                  </div>
                  <p className={styles.title}>{role.title}</p>
                  <p className={styles.period}>
                    <time>{role.start}</time>
                    <span aria-hidden="true">—</span>
                    <time>{role.end}</time>
                  </p>
                </div>

                <ul className={styles.bullets}>
                  {role.bullets.map((bullet, i) => (
                    <li key={i} className={styles.bullet}>
                      <span className={styles.bulletIndex} aria-hidden="true">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{bullet}</span>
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
