import '../../css/hero.css'
import TextType from '../ui/TextType'
import { useLanguage } from '../../i18n/LanguageContext'
import heroPhoto from '../../assets/london-photo.webp'

export default function Hero() {
  const { lang, t } = useLanguage()

  return (
    <section className="hero" id="home">
      <div className="hero__bg" aria-hidden="true" />

      <div className="hero__top">
        <span className="hero__badge">
          <span className="hero__badge-dot" />
          {t('hero.badge')}
        </span>
        <div className="hero__top-meta">
          <span>{t('hero.topMetaRole')}</span>
          <span>{t('hero.topMetaEdu')}</span>
        </div>
      </div>

      <div className="hero__grid">
        <div className="hero__content">
          <h1 className="hero__headline">
            <span className="hero__headline-role">
              <TextType
                key={`roles-${lang}`}
                text={[t('hero.roleDesigner'), t('hero.roleDeveloper'), t('hero.roleCreativeCoder')]}
                typingSpeed={70}
                deletingSpeed={40}
                pauseDuration={1800}
                initialDelay={300}
                loop
                showCursor
              />
            </span>
            <br />
            <em>{t('hero.headlineEm')}</em> {t('hero.headlineTail')}
          </h1>

          <TextType
            key={`tagline-${lang}`}
            as="p"
            className="hero__tagline"
            text={[t('hero.tagline')]}
            typingSpeed={16}
            initialDelay={2400}
            loop={false}
            showCursor={false}
          />

          <div className="hero__cta">
            <a href="#projects" className="btn btn-primary">
              {t('hero.ctaProjects')}
            </a>
            <a href="#contact" className="btn">
              {t('hero.ctaContact')}
            </a>
          </div>
        </div>

        <div className="hero__photo">
          <img src={heroPhoto} alt="Pojui Hsiao" />
        </div>
      </div>

      <div className="hero__footer">
        <div className="hero__footer-col">
          <span className="hero__footer-label">{t('hero.stackLabel')}</span>
          <span className="hero__footer-value">React · Node.js · Unity · Three.js</span>
        </div>
        <div className="hero__footer-col">
          <span className="hero__footer-label">{t('hero.eduLabel')}</span>
          <span className="hero__footer-value">{t('hero.eduValue')}</span>
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <div className="hero__scroll-line" />
        <span>{t('hero.scroll')}</span>
      </div>
    </section>
  )
}
