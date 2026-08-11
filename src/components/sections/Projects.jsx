import '../../css/projects.css'
import ProjectCard from '../ui/ProjectCard'
import { projects } from '../../data/projects.js'
import { useLanguage } from '../../i18n/LanguageContext'

export default function Projects() {
  const { t } = useLanguage()

  return (
    <section className="projects" id="projects">
      <div className="projects__inner">
        <div className="projects__header">
          <div>
            <p className="section-label">{t('projectsSection.label')}</p>
            <h2>{t('projectsSection.headingLine1')}<br /><em style={{ fontStyle: 'italic', fontFamily: 'var(--font-display)' }}>{t('projectsSection.headingEm')}</em></h2>
          </div>
          <span className="projects__count">{String(projects.length).padStart(2, '0')} {t('projectsSection.countSuffix')}</span>
        </div>

        <div className="projects__grid">
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
