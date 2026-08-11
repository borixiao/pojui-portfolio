import { useState, useEffect } from 'react'
import '../../css/navbar.css'
import { useLanguage } from '../../i18n/LanguageContext'

const LANGS = ['en', 'zh-TW', 'zh-CN']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { lang, setLang, t } = useLanguage()
  const menuId = 'navbar-menu'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { label: t('nav.about'), href: '#about' },
    { label: t('nav.skills'), href: '#skills' },
    { label: t('nav.projects'), href: '#projects' },
    { label: t('nav.contact'), href: '#contact' },
  ]

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <a href="#" className="navbar__logo">
        Pojui<span>.</span>
      </a>

      <ul id={menuId} className={`navbar__links${open ? ' open' : ''}`}>
        {links.map(l => (
          <li key={l.href}>
            <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          </li>
        ))}
        <li className="navbar__lang-item">
          <div className="navbar__lang" role="group" aria-label={t('langSwitcher.label')}>
            {LANGS.map(code => (
              <button
                key={code}
                type="button"
                className={`navbar__lang-btn${lang === code ? ' navbar__lang-btn--active' : ''}`}
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
              >
                {t(`langSwitcher.${code}`)}
              </button>
            ))}
          </div>
        </li>
      </ul>

      <button
        className="navbar__menu-btn"
        onClick={() => setOpen(o => !o)}
        aria-label={t('nav.toggleMenu')}
        aria-expanded={open}
        aria-controls={menuId}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  )
}
