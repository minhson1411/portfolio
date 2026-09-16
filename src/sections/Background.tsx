import { education, certificates, publication } from '../content/education'
import { SectionHead } from '../components/SectionHead'
import { Reveal } from '../components/Reveal'
import styles from './Background.module.css'

/**
 * Education, certificates and the published paper — all carried over from the
 * previous site, including every certificate link.
 */
export function Background() {
  return (
    <section
      className={`section ${styles.background}`}
      id="background"
      aria-labelledby="background-title"
    >
      <div className="shell">
        <SectionHead index="04" label="Background" title="Education & credentials." id="background-title" />

        <div className={styles.grid}>
          <Reveal className={styles.block} y={22}>
            <h3 className="label">Education</h3>
            <ul className={styles.list}>
              {education.map((item) => (
                <li key={item.school} className={styles.entry}>
                  <p className={styles.entryTitle}>{item.school}</p>
                  <p className={styles.entryMeta}>{item.detail}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className={styles.block} y={22}>
            <h3 className="label">Certificates</h3>
            <ul className={styles.list}>
              {certificates.map((cert) => (
                <li key={cert.href} className={styles.entry}>
                  <p className={styles.entryTitle}>{cert.title}</p>
                  <p className={styles.entryMeta}>
                    {cert.issuer}
                    {' — '}
                    <a
                      href={cert.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.link}
                      data-cursor="OPEN ↗"
                    >
                      view certificate ↗
                    </a>
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className={`${styles.block} ${styles.wide}`} y={22}>
            <h3 className="label">Publication</h3>
            <div className={styles.paper}>
              <p className={styles.paperTitle}>“{publication.title}”</p>
              <p className={styles.paperAuthors}>{publication.authors}</p>
              <p className={styles.entryMeta}>{publication.venue}</p>
              <a
                href={publication.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
                data-cursor="OPEN ↗"
              >
                read the paper ↗
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
