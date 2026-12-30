import { roles } from '../content/experience'
import { SectionHead } from '../components/SectionHead'
import { Reveal } from '../components/Reveal'
import styles from './Experience.module.css'

/** The full record. Every bullet is shown; nothing is behind an interaction. */
export function Experience() {
  return (
    <section
      className={`section ${styles.experience}`}
      data-tone="light"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="shell">
        <SectionHead title="Five years in production." id="experience-title" />

        <ol>
          {roles.map((role) => (
            <li key={role.id} className={styles.role}>
              <div className={styles.aside}>
                {role.logo ? (
                  <img
                    src={role.logo}
                    alt={`${role.company} logo`}
                    className={styles.logo}
                    width={64}
                    height={64}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className={`${styles.logo} ${styles.monogram}`} aria-hidden="true">
                    {role.company
                      .split(' ')
                      .map((word) => word[0])
                      .join('')}
                  </span>
                )}
                <div>
                  <h3 className={styles.company}>{role.company}</h3>
                  <p className={styles.title}>{role.title}</p>
                  <p className={styles.period}>
                    {role.period}
                    {role.location && (
                      <>
                        <br />
                        {role.location}
                      </>
                    )}
                  </p>
                </div>
              </div>

              <Reveal as="ul" className={styles.bullets} y={20}>
                {role.bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
