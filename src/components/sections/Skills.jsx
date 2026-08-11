import '../../css/skills.css'
import { useLanguage, pick } from '../../i18n/LanguageContext'

const skillCategories = [
  {
    id: 'frontend',
    className: 'frontend',
    label: { en: 'Frontend', 'zh-TW': '前端', 'zh-CN': '前端' },
    title: { en: 'Web Dev', 'zh-TW': '網頁開發', 'zh-CN': '网页开发' },
    items: {
      en: ['HTML & CSS', 'JavaScript (ES6+)', 'React', 'Vite', 'Responsive Design'],
      'zh-TW': ['HTML & CSS', 'JavaScript (ES6+)', 'React', 'Vite', '響應式設計'],
      'zh-CN': ['HTML & CSS', 'JavaScript (ES6+)', 'React', 'Vite', '响应式设计'],
    },
  },
  {
    id: 'backend',
    className: 'backend',
    label: { en: 'Backend', 'zh-TW': '後端', 'zh-CN': '后端' },
    title: { en: 'Server Side', 'zh-TW': '伺服器端', 'zh-CN': '服务器端' },
    items: {
      en: ['Node.js', 'Express', 'MySQL', 'REST APIs', 'Git / GitHub'],
      'zh-TW': ['Node.js', 'Express', 'MySQL', 'REST APIs', 'Git / GitHub'],
      'zh-CN': ['Node.js', 'Express', 'MySQL', 'REST APIs', 'Git / GitHub'],
    },
  },
  {
    id: 'creative',
    className: 'creative',
    label: { en: 'Creative Tools', 'zh-TW': '創意工具', 'zh-CN': '创意工具' },
    title: { en: 'Making', 'zh-TW': '動手做', 'zh-CN': '动手做' },
    items: {
      en: ['Unity & C#', 'VR Development', 'Figma', 'Prototyping', 'Digital Illustration'],
      'zh-TW': ['Unity & C#', 'VR 開發', 'Figma', '原型設計', '數位插畫'],
      'zh-CN': ['Unity & C#', 'VR 开发', 'Figma', '原型设计', '数字插画'],
    },
  },
  {
    id: 'research',
    className: 'research',
    label: { en: 'Research', 'zh-TW': '研究', 'zh-CN': '研究' },
    title: { en: 'Thinking', 'zh-TW': '思考', 'zh-CN': '思考' },
    items: {
      en: ['AI / GenAI', 'Digital Marketing', 'Consumer Perception', 'Thematic Analysis', 'Academic Writing'],
      'zh-TW': ['AI／生成式 AI', '數位行銷', '消費者認知', '主題分析', '學術寫作'],
      'zh-CN': ['AI／生成式 AI', '数字营销', '消费者认知', '主题分析', '学术写作'],
    },
  },
]

export default function Skills() {
  const { lang, t } = useLanguage()

  return (
    <section className="skills" id="skills">
      <div className="skills__inner">
        <div className="skills__header">
          <div>
            <p className="section-label">{t('skills.label')}</p>
            <h2>{t('skills.headingLine1')}<br /><em style={{ fontStyle: 'italic', fontFamily: 'var(--font-display)' }}>{t('skills.headingEm')}</em></h2>
          </div>
          <span className="skills__subtext">{t('skills.subtext')}</span>
        </div>

        <div className="skills__grid">
          {skillCategories.map(cat => (
            <div key={cat.id} className={`skills__card ${cat.className}`}>
              <p className="skills__card-label">{pick(cat.label, lang)}</p>
              <h3 className="skills__card-title">{pick(cat.title, lang)}</h3>
              <div className="skills__items">
                {pick(cat.items, lang).map(item => (
                  <span key={item} className="skills__item">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
