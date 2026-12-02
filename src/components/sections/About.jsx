import '../../css/about.css'
import photo from '../../assets/Brian.webp'
import Lanyard from '../ui/Lanyard'
import { useLanguage } from '../../i18n/LanguageContext'

const tagKeys = [
  { key: 'about.tag1', color: '' },
  { key: 'about.tag2', color: 'red' },
  { key: 'about.tag3', color: 'green' },
  { key: 'about.tag4', color: 'purple' },
  { key: 'about.tag5', color: 'gold' },
  { key: 'about.tag6', color: 'purple' },
  { key: 'about.tag7', color: '' },
]

export default function About() {
  const { t } = useLanguage()

  return (
    <section className="about" id="about">
      <div className="about__grid">
        <div className="about__photo-frame--lanyard">
          <Lanyard position={[0, 0, 13]} gravity={[0, -40, 0]} fov={20} frontImage={photo} />
        </div>

        {/* Right: text */}
        <div className="about__right">
          <p className="section-label">{t('about.label')}</p>

          <h2 className="about__heading">
            {t('about.headingLine1')}<br />
            <em>{t('about.headingEm')}</em><br />
            {t('about.headingLine3')}
          </h2>

          <p className="about__text">{t('about.p1')}</p>
          <p className="about__text">{t('about.p2')}</p>
          <p className="about__text">{t('about.p3')}</p>

          <div className="about__tags">
            {tagKeys.map(tag => (
              <span key={tag.key} className={`about__tag ${tag.color}`}>{t(tag.key)}</span>
            ))}
          </div>

          <span className="about__annotation">{t('about.annotation')}</span>
        </div>
      </div>
    </section>
  )
}
