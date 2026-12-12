import '../../css/projects.css'
import { processingProjects } from '../../data/projects.js'
import { useLanguage, pick } from '../../i18n/LanguageContext'

export default function ProcessingProjects() {
  const { lang, t } = useLanguage()

  return (
    <section className="processing-section" id="creative-coding">
      <div className="processing-section__inner">
        <div className="processing-section__header">
          <div>
            <p className="section-label">{t('processing.label')}</p>
            <h2>{t('processing.heading')}</h2>
          </div>
          <span className="processing-section__subtext">{t('processing.subtext')}</span>
        </div>

        <div className="processing-section__grid processing-section__grid--open">
          {processingProjects.map(p => {
            const href = p.demo || p.sourceCode
            return (
            <div key={p.id} className="processing-block">
              <div className="processing-block__img">
                {p.image
                  ? <img src={p.image} alt={p.title} />
                  : <div className="processing-block__placeholder"><span>{p.title}</span></div>
                }
              </div>

              <p className="processing-block__label">{t('processing.cardLabel')}</p>
              <h3 className="processing-block__title">
                {href ? (
                  <a className="card-link" href={href} target="_blank" rel="noopener noreferrer">{p.title}</a>
                ) : p.title}
              </h3>
              <p className="processing-block__desc">{pick(p.description, lang)}</p>

              {p.tech && (
                <div className="processing-block__tech">
                  {p.tech.map(tech => <span key={tech} className="processing-block__tag">{tech}</span>)}
                </div>
              )}

              <div className="processing-block__actions">
                {p.sourceCode && (
                  <a href={p.sourceCode} className="btn btn-small" target="_blank" rel="noopener noreferrer">{t('processing.code')}</a>
                )}
                {p.demo && (
                  <a href={p.demo} className="btn btn-small btn-primary" target="_blank" rel="noopener noreferrer">{t('processing.demo')}</a>
                )}
              </div>
            </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
