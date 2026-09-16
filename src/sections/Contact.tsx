import { site } from '../content/site'
import { Reveal } from '../components/Reveal'
import { MagneticLink } from '../components/MagneticLink'
import styles from './Contact.module.css'

/**
 * Closing section. The heading and body are the previous site's contact copy,
 * unchanged, and both social links are carried over.
 */
export function Contact() {
  return (
    <section className={styles.contact} id="contact" aria-labelledby="contact-title">
      <div className="shell">
        <Reveal className={styles.inner} y={24}>
          <p className="label">Contact</p>

          <h2 id="contact-title" className={`display ${styles.title}`}>
            {site.contact.heading}
          </h2>

          <p className={styles.body}>{site.contact.body}</p>

          <ul className={styles.links}>
            {site.socials.map((social) => (
              <li key={social.label}>
                <MagneticLink
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                  data-cursor="OPEN ↗"
                >
                  <span>{social.label}</span>
                  <span aria-hidden="true">↗</span>
                </MagneticLink>
              </li>
            ))}
          </ul>

          <div className={styles.portrait}>
            <img
              src={site.contactPortrait}
              alt={`Portrait of ${site.name}`}
              width={200}
              height={200}
              loading="lazy"
              decoding="async"
            />
          </div>
        </Reveal>
      </div>

      <footer className={styles.footer}>
        <div className="shell">
          <div className={styles.footerRow}>
            <p>
              {site.fullName} <span aria-hidden="true">·</span> {site.role}
            </p>
            <p>{site.location}</p>
          </div>
        </div>
      </footer>
    </section>
  )
}
