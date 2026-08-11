import '../../css/design.css'
import { designProjects } from '../../data/projects.js'
import { useLanguage, pick } from '../../i18n/LanguageContext'

export default function GraphicDesign() {
  const { lang, t } = useLanguage()

  return (
    <section className="design" id="design">
      <div className="design__inner">
        <div className="design__header">
          <div>
            <p className="section-label">{t('design.label')}</p>
            <h2>{t('design.headingLine1')}<br /><em style={{ fontStyle: 'italic', fontFamily: 'var(--font-display)' }}>{t('design.headingEm')}</em></h2>
          </div>
          <span className="design__subtext">{t('design.subtext')}</span>
        </div>

        <div className="design__grid">
          {designProjects.map(p => {
            const category = pick(p.category, lang)
            const description = pick(p.description, lang)
            const tags = pick(p.tags, lang)

            return (
              <div key={p.id} className="design-card">
                <div className="design-card__main-img">
                  <img src={p.image} alt={p.title} />
                  <span className="design-card__year">{p.year}</span>
                </div>

                <div className="design-card__body">
                  <div className="design-card__meta">
                    <p className="design-card__label">{category}</p>
                    <h3 className="design-card__title">{p.title}</h3>
                    <p className="design-card__desc">{description}</p>

                    {p.collaborators && p.collaborators.length > 0 && (
                      <p className="design-card__collab">
                        <span>{t('design.collabPrefix')}</span> {p.collaborators.join(', ')}
                      </p>
                    )}

                    <div className="design-card__tags">
                      {tags.map(tag => (
                        <span key={tag} className="design-card__tag">{tag}</span>
                      ))}
                    </div>
                  </div>

                  {p.gallery && p.gallery.length > 0 && (
                    <div className={`design-card__gallery design-card__gallery--${p.gallery.length}`}>
                      {p.gallery.map((img, i) => (
                        <div key={i} className="design-card__gallery-img">
                          <img src={img} alt={`${p.title} detail ${i + 1}`} />
                        </div>
                      ))}
                    </div>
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
