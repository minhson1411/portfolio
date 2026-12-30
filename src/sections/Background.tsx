import { education, certificates, publication } from '../content/education'
import { SectionHead } from '../components/SectionHead'
import { Reveal } from '../components/Reveal'
import styles from './Background.module.css'

export function Background() {
  return (
    <section
      className={`section ${styles.background}`}
      id="background"
      aria-labelledby="background-title"
    >
      <div className="shell">
        <SectionHead title="Education & credentials." id="background-title" />

        <div className={styles.grid}>
          <Reveal className={`glass ${styles.panel} ${styles.paper}`}>
            <h3 className={styles.kind}>Publication</h3>
            <p className={styles.paperTitle}>“{publication.title}”</p>
            <p className={styles.meta}>{publication.authors}</p>
            <p className={styles.meta}>{publication.venue}</p>
            <a href={publication.href} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              Read the paper
            </a>
          </Reveal>

          <Reveal className={`glass ${styles.panel}`}>
            <h3 className={styles.kind}>Education</h3>
            {education.map((item) => (
              <div key={item.school}>
                <p className={styles.entry}>{item.school}</p>
                <p className={styles.meta}>{item.detail}</p>
              </div>
            ))}
          </Reveal>

          <Reveal className={`glass ${styles.panel}`}>
            <h3 className={styles.kind}>Certificates</h3>
            <ul className={styles.certs}>
              {certificates.map((cert) => (
                <li key={cert.href}>
                  <div>
                    <p className={styles.entry}>{cert.title}</p>
                    <p className={styles.meta}>{cert.issuer}</p>
                  </div>
                  <a href={cert.href} target="_blank" rel="noopener noreferrer" className={`text-link ${styles.view}`}>
                    View<span className="sr-only"> certificate: {cert.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
