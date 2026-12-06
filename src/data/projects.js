import deg92Cover from '../assets/design/92deg-cover.webp'
import deg92Brew from '../assets/design/92deg-scouse-brew.webp'
import deg92Pack from '../assets/design/92deg-packaging.webp'
import reebokPoster from '../assets/design/reebok-poster.webp'
import reebokLogo from '../assets/design/reebok-logo.jpg'
import reebokProducts from '../assets/design/reebok-products.jpg'
import reebokBillboard from '../assets/design/reebok-billboard.jpg'
import reebokUiux from '../assets/design/reebok-uiux.webp'
import artsyImg from '../assets/artsy-dublin.webp'
import hybridImg from '../assets/hybrid-plant.jpeg'
import SJGImg from '../assets/SanJuanGaztelugatxe.webp'
import returnImg from '../assets/return.webp'
import processing1 from '../assets/spaceFuelRun.webp'
import Solarsystem from '../assets/Solarsystem.webp'
import Fleurdeserre from '../assets/Fleurdeserre.webp'
import winhornImg from '../assets/winhorn-mockup.webp'
import memoryMuseumImg from '../assets/memory-museum-cover.webp'

const WEB_APP = { en: 'Web App', 'zh-TW': '網頁應用', 'zh-CN': '网页应用' }
const WEB_DEV_TAG = { en: 'WEB DEV', 'zh-TW': '網頁開發', 'zh-CN': '网页开发' }

export const projects = [
  {
    id: 5,
    title: "Memory Museum",
    category: WEB_APP,
    description: {
      en: "A mobile-first web app that turns everyday objects into a personal museum. Photograph an item, let AI cut it out as a sticker or build a 3D model, then arrange it with notes, photos and audio on a memory canvas you can share by link. Available in English and Chinese.",
      'zh-TW': '一個以手機體驗為主的網頁應用,把日常物件變成個人博物館。拍下物品後,可用 AI 去背做成貼紙或生成 3D 模型,再和文字、照片、音訊一起擺放在記憶畫布上,並透過連結分享。支援中英文介面。',
      'zh-CN': '一个以手机体验为主的网页应用,把日常物件变成个人博物馆。拍下物品后,可用 AI 抠图做成贴纸或生成 3D 模型,再和文字、照片、音频一起摆放在记忆画布上,并通过链接分享。支持中英文界面。',
    },
    tech: ["JavaScript", "Vite", "Firebase", "OpenAI API", "Tripo 3D", "Capacitor", "Vercel"],
    image: memoryMuseumImg,
    color: "#f7f9fd",
    accent: "#89452a",
    github: null,
    demo: "https://memory-museum-web.vercel.app/",
    tag: WEB_DEV_TAG,
  },
  {
    id: 1,
    title: "Artsy Dublin",
    category: WEB_APP,
    description: {
      en: "An arts and culture event discovery platform for Dublin. Aggregates exhibitions, performances, and open-call events with location-based filtering and personalised recommendations.",
      'zh-TW': '一個都柏林藝文活動探索平台,彙整展覽、表演與徵件活動,並提供以地點篩選與個人化推薦功能。',
      'zh-CN': '一个都柏林艺文活动探索平台,汇整展览、演出与征件活动,并提供基于地点的筛选与个性化推荐功能。',
    },
    tech: ["React", "Node.js", "Express", "MySQL"],
    image: artsyImg,
    color: "#e8e0d4",
    accent: "#c4a882",
    github: null,
    demo: "https://artsy-dublin.vercel.app/",
    tag: WEB_DEV_TAG,
  },
  {
    id: 2,
    title: "San Juan de Gaztelugatxe",
    category: WEB_APP,
    description: {
      en: "The purpose of this website is to help people understand and plan a visit to San Juan de Gaztelugatxe. ",
      'zh-TW': '這個網站的目的是協助大家認識並規劃前往聖胡安・德・加斯特盧加特薩的旅程。',
      'zh-CN': '这个网站的目的是帮助大家了解并规划前往圣胡安·德·加斯特卢加特萨的旅程。',
    },
    tech: ["HTML", "CSS", "JavaScript", "Digital Marketing"],
    image: SJGImg,
    color: "#e0d4e0",
    accent: "#9b7aad",
    github: 'https://github.com/borixiao/html-SanJuanGaztelugatxe',
    demo: 'https://borixiao.github.io/html-SanJuanGaztelugatxe/',
    tag: WEB_DEV_TAG,
  },
  {
    id: 3,
    title: "FLEUR DE SERRE",
    category: WEB_APP,
    description: {
      en: "The website is designed to showcase plants with a French-inspired visual style",
      'zh-TW': '這個網站以法式風格的視覺設計來展示植物。',
      'zh-CN': '这个网站以法式风格的视觉设计来展示植物。',
    },
    tech: ["HTML", "CSS", "JavaScript", "Digital Marketing"],
    image: Fleurdeserre,
    color: "#e0d4e0",
    accent: "#9b7aad",
    github: 'https://github.com/borixiao/midterm-1',
    demo: 'https://borixiao.github.io/midterm-1/',
    tag: WEB_DEV_TAG,
  },
  {
    id: 4,
    title: "Winhorn Ecommerce",
    category: WEB_APP,
    description: {
      en: "A full-stack e-commerce platform for a sporting goods brand. Includes a public storefront with brand-based category browsing, product listings and detail pages, member registration and login, and a full shopping cart and checkout flow. A companion admin dashboard manages products, categories and subcategories, members, and orders, all backed by a MySQL database.",
      'zh-TW': '一個為運動用品品牌打造的全端電商平台。包含前台商店(依品牌分類瀏覽、商品列表與詳細頁)、會員註冊與登入,以及完整的購物車與結帳流程。搭配後台管理系統,可管理商品、分類與子分類、會員與訂單,並以 MySQL 資料庫作為後端儲存。',
      'zh-CN': '一个为运动用品品牌打造的全栈电商平台。包含前台商店(按品牌分类浏览、商品列表与详情页)、会员注册与登录,以及完整的购物车与结账流程。配套后台管理系统,可管理商品、分类与子分类、会员与订单,并以 MySQL 数据库作为后端存储。',
    },
    tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "phpMyAdmin", "InfinityFree"],
    image: winhornImg,
    color: "#dce6ec",
    accent: "#4a7fa5",
    github: 'https://github.com/borixiao/Grad_Project2/tree/agent/portfolio-polish',
    demo: 'https://winhorn-shopping.fwh.is/',
    tag: WEB_DEV_TAG,
  },
];

export const designProjects = [
  {
    id: 'd1',
    title: 'Reebok Brand Identity Redesign',
    category: { en: 'Brand Identity', 'zh-TW': '品牌識別', 'zh-CN': '品牌识别' },
    description: {
      en: 'A full brand identity redesign for Reebok — including a new logo mark, campaign posters, merchandise mockups, billboard advertising, and a responsive website redesign. Built around the campaign line "Be Bold. Be You."',
      'zh-TW': '一個為 Reebok 打造的完整品牌識別重新設計專案——包含全新標誌、宣傳海報、商品模擬圖、看板廣告,以及響應式網站改版。整體圍繞著「Be Bold. Be You.」這句宣傳標語展開。',
      'zh-CN': '一个为 Reebok 打造的完整品牌识别重新设计项目——包含全新标志、宣传海报、商品模拟图、广告牌,以及响应式网站改版。整体围绕着「Be Bold. Be You.」这句宣传标语展开。',
    },
    tags: {
      en: ['Brand Identity', 'Logo Design', 'UI/UX', 'Campaign', 'Merchandise'],
      'zh-TW': ['品牌識別', '標誌設計', 'UI/UX', '行銷企劃', '周邊商品'],
      'zh-CN': ['品牌识别', '标志设计', 'UI/UX', '营销企划', '周边商品'],
    },
    image: reebokPoster,
    gallery: [reebokLogo, reebokProducts, reebokBillboard, reebokUiux],
    year: '2025',
    collaborators: ['Zhibo Cao', 'Dhanshri Sormace'],
  },
  {
    id: 'd2',
    title: '92 Degrees Brand Refresh',
    category: { en: 'Brand Strategy', 'zh-TW': '品牌策略', 'zh-CN': '品牌策略' },
    description: {
      en: 'A marketing and brand refresh proposal for 92 Degrees, a Liverpool-based specialty coffee brand. Proposed "Scouse Brew" as a signature product rooted in local identity, alongside signature packaging and a merchandise line.',
      'zh-TW': '為利物浦精品咖啡品牌 92 Degrees 提出的行銷與品牌重塑提案。提出以在地認同為核心的招牌商品「Scouse Brew」,並搭配特色包裝與周邊商品系列。',
      'zh-CN': '为利物浦精品咖啡品牌 92 Degrees 提出的营销与品牌重塑提案。提出以本地认同为核心的招牌产品「Scouse Brew」,并搭配特色包装与周边产品系列。',
    },
    tags: {
      en: ['Brand Strategy', 'Marketing', 'Visual Design', 'Product Concept'],
      'zh-TW': ['品牌策略', '行銷', '視覺設計', '產品概念'],
      'zh-CN': ['品牌策略', '营销', '视觉设计', '产品概念'],
    },
    image: deg92Cover,
    gallery: [deg92Brew, deg92Pack],
    year: '2025',
    collaborators: [],
  },
]

export const processingProjects = [
  {
    id: 'p1',
    title: 'Particle Flow',
    description: {
      en: 'Generative particle system reacting to mouse movement.',
      'zh-TW': '會隨滑鼠移動產生反應的生成式粒子系統。',
      'zh-CN': '会随鼠标移动产生反应的生成式粒子系统。',
    },
    image: processing1,
    sourceCode: null,
    demo: null,
  },
  {
    id: 'p2',
    title: 'Noise Terrain',
    description: {
      en: 'Perlin noise landscape with animated colour gradient.',
      'zh-TW': '以 Perlin noise 生成的地形,搭配動態漸層色彩。',
      'zh-CN': '以 Perlin noise 生成的地形,搭配动态渐变色彩。',
    },
    image: Solarsystem,
    sourceCode: null,
    demo: null,
  },
  {
    id: 'p4',
    title: 'Hybrid Plant Ecology',
    description: {
      en: 'A speculative VR ecosystem built in Unity exploring hybrid organism design. Imagines plant-animal chimeras evolving in response to climate scenarios — part science fiction, part ecological commentary.',
      'zh-TW': '一個以 Unity 打造的推測性 VR 生態系統,探索混種生物的設計。想像植物與動物的嵌合體如何因應氣候情境演化——半科幻、半生態評論。',
      'zh-CN': '一个以 Unity 打造的推测性 VR 生态系统,探索混种生物的设计。想象植物与动物的嵌合体如何因应气候情境演化——半科幻、半生态评论。',
    },
    tech: ['Unity', 'C#', 'VR', '3D Modelling'],
    image: hybridImg,
    sourceCode: null,
    demo: null,
  },
  {
    id: 'p5',
    title: 'The Return',
    description: {
      en: 'An experimental interactive horror narrative created with Twine. Inspired by Eastern Folk Horror and psychological thriller storytelling, the project explores memory, guilt, and karmic cycles through branching narrative design, religious symbolism, and atmosphere-driven interaction.',
      'zh-TW': '一個以 Twine 製作的實驗性互動恐怖敘事作品。取材自東方民俗恐怖與心理驚悚敘事,透過分支敘事設計、宗教象徵與氛圍導向的互動,探討記憶、罪咎與因果輪迴。',
      'zh-CN': '一个以 Twine 制作的实验性互动恐怖叙事作品。取材自东方民俗恐怖与心理惊悚叙事,通过分支叙事设计、宗教象征与氛围导向的互动,探讨记忆、愧疚与因果轮回。',
    },
    tech: ['Twine', 'Narrative Design', 'Interactive Storytelling', 'Sound Design'],
    image: returnImg,
    sourceCode: null,
    demo: 'https://brian0725.itch.io/the-return-10',
  },
]
