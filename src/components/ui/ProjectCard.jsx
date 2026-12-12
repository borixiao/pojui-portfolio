import { useLanguage, pick } from '../../i18n/LanguageContext'

export default function ProjectCard({ project }) {
  const { title, color, accent, github, demo, image } = project
  const { lang, t } = useLanguage()
  const category = pick(project.category, lang)
  const description = pick(project.description, lang)
  const tag = pick(project.tag, lang)
  // Clicking anywhere on the card opens this; the buttons still work on their own.
  const href = demo || github

  return (
    <article className="project-card">
      <div className="project-card__image" style={{ background: color }}>
        {image ? (
          <img src={image} alt={title} style={{
            width: '100%', height: '100%', objectFit: 'cover', display: 'block'
          }} />
        ) : (
          <div className="project-card__img-placeholder" data-label={title} />
        )}
        <span className="project-card__tag">{tag}</span>
      </div>

      <div className="project-card__body">
        <p className="project-card__category">{category}</p>
        <h3 className="project-card__title">
          {href ? (
            <a className="card-link" href={href} target="_blank" rel="noopener noreferrer">{title}</a>
          ) : title}
        </h3>
        <p className="project-card__desc">{description}</p>

        <div className="project-card__stack">
          {project.tech.map(tech => (
            <span key={tech} className="project-card__pill">{tech}</span>
          ))}
        </div>

        <div className="project-card__actions">
          {github && (
            <a href={github} className="btn btn-small" target="_blank" rel="noopener noreferrer">
              {t('projectsSection.github')}
            </a>
          )}
          {demo && (
            <a href={demo} className="btn btn-small btn-primary" target="_blank" rel="noopener noreferrer">
              {t('projectsSection.liveDemo')}
            </a>
          )}
          {!github && !demo && (
            <span className="btn btn-small" style={{ opacity: 0.5, cursor: 'default', pointerEvents: 'none' }}>
              {t('projectsSection.researchProject')}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
