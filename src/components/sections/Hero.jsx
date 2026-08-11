import { useState } from 'react'
import '../../css/hero.css'
import AppleLogo from '../illustrations/AppleLogo'
import TextType from '../ui/TextType'
import Pencil from '../illustrations/Pencil'
import { useLanguage } from '../../i18n/LanguageContext'

const workspaceObjects = [
  { className: 'hero__object hero__object--notebook', label: 'Notebook' },
  { className: 'hero__object hero__object--disk', label: 'Portable drive' },
  { className: 'hero__object hero__object--card', label: 'Reference card' },
]

export default function Hero() {
  const [nameDone, setNameDone] = useState(false)
  const { lang, t } = useLanguage()

  return (
    <section className="hero" id="home">
      <div className="hero__objects" aria-hidden="true">
        {workspaceObjects.map(item => (
          <span key={item.label} className={item.className} />
        ))}
        <Pencil className="hero__pencil" size={130} />
      </div>

      {/* MacBook with stickers */}
      <div className="hero__macbook" aria-hidden="true">
        <div className="hero__macbook-lid">
          <AppleLogo className="hero__macbook-apple" color="rgba(26,23,20,0.5)" />
          <div className="hero__sticker hero__sticker--heart">♥<span>be kind</span></div>
          <div className="hero__sticker hero__sticker--star">keep going ★</div>
          <div className="hero__sticker hero__sticker--coffee">☕ good days</div>
          <div className="hero__sticker hero__sticker--plant">🌿</div>
          <div className="hero__sticker hero__sticker--camera">📷</div>
          <div className="hero__sticker hero__sticker--vibes">good vibes</div>
        </div>
      </div>

      <div className="hero__content">
        <TextType
          key={`eyebrow-${lang}`}
          as="p"
          className="hero__eyebrow"
          text={[t('hero.eyebrow')]}
          typingSpeed={55}
          initialDelay={300}
          loop={false}
          showCursor={false}
        />

        <h1 className="hero__name">
          <TextType
            as="span"
            text={["Pojui"]}
            typingSpeed={120}
            initialDelay={1400}
            loop={false}
            showCursor={false}
            onDone={() => setNameDone(true)}
          /><span className="hero__name-dot" style={{ opacity: nameDone ? 1 : 0, transition: 'opacity 0.3s ease' }}>.</span>
        </h1>

        <div className="hero__roles">
          <TextType
            key={`roles-${lang}`}
            text={[t('hero.roleDesigner'), t('hero.roleDeveloper'), t('hero.roleCreativeCoder')]}
            typingSpeed={70}
            deletingSpeed={40}
            pauseDuration={1800}
            initialDelay={1900}
            loop
            showCursor
          />
        </div>

        <TextType
          key={`tagline-${lang}`}
          as="p"
          className="hero__tagline"
          text={[t('hero.tagline')]}
          typingSpeed={18}
          initialDelay={2600}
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

      <div className="hero__meta hero__meta--left">
        <span>{t('hero.metaBasedIn')}</span>
        <span>TCD / IDM</span>
      </div>

      <div className="hero__meta hero__meta--right">
        <span>Web</span>
        <span>AI</span>
        <span>VR</span>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <div className="hero__scroll-line" />
        <span>{t('hero.scroll')}</span>
      </div>
    </section>
  )
}
