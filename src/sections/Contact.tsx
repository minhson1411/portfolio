import { site } from '../content/site'
import { Reveal } from '../components/Reveal'
import { ContactForm } from '../components/ContactForm'
import styles from './Contact.module.css'

export function Contact() {
  return (
    <section className={`section ${styles.contact}`} id="contact" aria-labelledby="contact-title">
      <div className={`shell ${styles.grid}`}>
        <Reveal className={styles.intro}>
          <h2 id="contact-title" className={`display ${styles.title}`}>
            {site.contact.heading}
          </h2>
          <p className={styles.body}>{site.contact.body}</p>
          <div className={styles.person}>
            <img
              src={site.contactPortrait}
              alt={`Portrait of ${site.name}`}
              width={96}
              height={96}
              loading="lazy"
              decoding="async"
            />
            <ul className={styles.links}>
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" className="btn btn-glass glass">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>

      <footer className={`shell ${styles.footer}`}>
        <p>
          {site.fullName}, {site.role}
        </p>
        <p>{site.location}</p>
      </footer>
    </section>
  )
}
