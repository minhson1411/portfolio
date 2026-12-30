import { featured, alsoBuilt, type Project } from '../content/projects'
import { SectionHead } from '../components/SectionHead'
import { ProjectFigure } from '../components/ProjectFigure'
import { Reveal } from '../components/Reveal'
import { useTilt } from '../hooks/useTilt'
import styles from './Work.module.css'

function ProjectCard({ project }: { project: Project }) {
  const tilt = useTilt<HTMLElement>()
  return (
    <article ref={tilt} className={`glass ${styles.card}`}>
      <div className={styles.figure}>
        <ProjectFigure id={project.id} />
      </div>
      <div className={styles.heading}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.meta}>
          {project.org}, {project.year}
        </p>
      </div>
      {project.metric && (
        <p className={styles.metric}>
          <strong>{project.metric.value}</strong> {project.metric.label}
        </p>
      )}
      <p className={styles.summary}>{project.summary}</p>
      <p className={styles.detail}>{project.detail}</p>
      <div className={styles.foot}>
        <ul className="chips" aria-label="Technologies">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        {project.href && (
          <a href={project.href} target="_blank" rel="noopener noreferrer" className="text-link">
            {project.linkLabel ?? 'View project'}
          </a>
        )}
      </div>
    </article>
  )
}

export function Work() {
  return (
    <section className={`section ${styles.work}`} id="work" aria-labelledby="work-title">
      <div className="shell">
        <SectionHead title="Systems, shipped." id="work-title">
          Work from the roles in the experience section, alongside personal projects and published
          research.
        </SectionHead>

        <div className={styles.grid}>
          {featured.map((project) => (
            <Reveal key={project.id} className={styles.cell}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal className={styles.also}>
          <h3 className={styles.alsoTitle}>Also built</h3>
          <ul className={styles.alsoList}>
            {alsoBuilt.map((item) => (
              <li key={item.id}>
                <h4>{item.title}</h4>
                <p className={styles.alsoSummary}>{item.summary}</p>
                <p className={styles.alsoMeta}>
                  {item.org}: {item.stack.join(', ')}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
