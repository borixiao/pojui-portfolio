import '../../css/contact.css'
import { useLanguage } from '../../i18n/LanguageContext'

const socialLinks = [
  {
    name: 'Email',
    handle: 'ntue19037@gmail.com',
    href: 'mailto:ntue19037@gmail.com',
  },
  {
    name: 'LinkedIn',
    handle: 'https://www.linkedin.com/in/pojui-hsiao-183797333',
    href: 'https://www.linkedin.com/in/pojui-hsiao-183797333',
  },
  {
    name: 'GitHub',
    handle: '@borixiao',
    href: 'https://github.com/borixiao?tab=repositories',
  },
]

export default function Contact() {
  const { t } = useLanguage()

  return (
    <section className="contact" id="contact">
      <div className="contact__inner">
        {/* Left */}
        <div className="contact__left">
          <p className="section-label">{t('contact.label')}</p>
          <h2 className="contact__heading">
            {t('contact.headingLine1')}<br />
            <em>{t('contact.headingEm')}</em><br />
            {t('contact.headingLine3')}
          </h2>
          <p className="contact__subtext">{t('contact.subtext')}</p>
          <a href="mailto:ntue19037@gmail.com" className="contact__email-link">
            ntue19037@gmail.com ↗
          </a>
          <div>
            <span className="contact__annotation">{t('contact.annotation')}</span>
          </div>
        </div>

        {/* Right */}
        <div className="contact__right">
          <p className="contact__links-heading">{t('contact.findMeOn')}</p>
          <div className="contact__social-links">
            {socialLinks.map(link => (
              <a
                key={link.name}
                href={link.href}
                className="contact__social-link"
                target={link.name !== 'Email' ? '_blank' : undefined}
                rel="noopener noreferrer"
              >
                <span className="contact__social-name">{link.name}</span>
                <span className="contact__social-handle">{link.handle}</span>
                <span className="contact__social-arrow">→</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="contact__footer">
        <span className="contact__footer-copy">{t('contact.footerCopy')}</span>
        <button
          className="contact__footer-back"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          {t('contact.backToTop')}
        </button>
      </div>
    </section>
  )
}
