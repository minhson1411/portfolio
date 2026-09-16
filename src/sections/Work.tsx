import { useState } from 'react'
import { featured, alsoBuilt } from '../content/projects'
import { roles } from '../content/experience'
import { SectionHead } from '../components/SectionHead'
import { Reveal } from '../components/Reveal'
import styles from './Work.module.css'

const roleName = (id: string) => roles.find((r) => r.id === id)?.company ?? ''

/**
 * Projects are presented as a system index rather than a grid of cards: one
 * continuous ruled list that opens in place. Expanding a row reveals how the
 * thing was actually built — stack, scale and mechanism — without navigating
 * away or hiding anything behind a hover-only affordance.
 */
export function Work() {
  const [open, setOpen] = useState<string | null>(featured[0]?.id ?? null)

  return (
    <section className={`section ${styles.work}`} id="work" aria-labelledby="work-title">
      <div className="shell">
        <SectionHead index="01" label="Selected work" title="Systems, shipped." id="work-title">
          Every project below is drawn from the roles in the experience section. Figures are the
          ones recorded there.
        </SectionHead>

        <Reveal className={styles.list} y={20}>
          {featured.map((project) => {
            const isOpen = open === project.id
            return (
              <article key={project.id} className={styles.row} data-open={isOpen || undefined}>
                <h3 className={styles.rowHeading}>
                  <button
                    type="button"
                    className={styles.trigger}
                    aria-expanded={isOpen}
                    aria-controls={`panel-${project.id}`}
                    onClick={() => setOpen(isOpen ? null : project.id)}
                    data-cursor={isOpen ? 'CLOSE' : 'OPEN'}
                  >
                    <span className={styles.index}>{project.index}</span>
                    <span className={styles.titleWrap}>
                      <span className={`display ${styles.title}`}>{project.title}</span>
                      <span className={styles.meta}>
                        {project.org} <span aria-hidden="true">·</span> {project.year}
                      </span>
                    </span>
                    {project.metric && (
                      <span className={styles.metric}>
                        <span className={styles.metricValue}>{project.metric.value}</span>
                        <span className={styles.metricLabel}>{project.metric.label}</span>
                      </span>
                    )}
                    <span className={styles.chevron} aria-hidden="true">
                      <i />
                      <i />
                    </span>
                  </button>
                </h3>

                <div
                  id={`panel-${project.id}`}
                  className={styles.panel}
                  role="region"
                  aria-label={`${project.title} detail`}
                  hidden={!isOpen}
                >
                  <div className={styles.panelInner}>
                    <div className={styles.panelCopy}>
                      <p className={styles.summary}>{project.summary}</p>
                      <p className={styles.detail}>{project.detail}</p>
                    </div>
                    <div className={styles.panelSide}>
                    <ul className={styles.stack}>
                      {project.stack.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                    <p className={styles.provenance}>
                      Built at {roleName(project.roleId) || project.org}
                      {project.href && (
                        <>
                          {' — '}
                          <a
                            href={project.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.link}
                            data-cursor="OPEN ↗"
                          >
                            read the paper ↗
                          </a>
                        </>
                      )}
                    </p>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </Reveal>

        <Reveal className={styles.alsoWrap} y={20}>
          <h3 className={`label ${styles.alsoTitle}`}>Also built</h3>
          <ul className={styles.also}>
            {alsoBuilt.map((item) => (
              <li key={item.id} className={styles.alsoItem}>
                <h4 className={styles.alsoName}>{item.title}</h4>
                <p className={styles.alsoSummary}>{item.summary}</p>
                <p className={styles.alsoMeta}>
                  <span>{item.org}</span>
                  <span className={styles.alsoStack}>{item.stack.join(' · ')}</span>
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
