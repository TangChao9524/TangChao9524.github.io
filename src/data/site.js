import { asset } from '../lib/asset'

export const profile = {
  name: '郑俊潮',
  latin: 'TANG CHAO',
  social: 'Tang唐潮',
  title: '资深视觉设计',
  roles: ['视觉设计师', '品牌设计师', 'AI 设计师', '资深视觉设计'],
  email: 'tangchao9524@outlook.com',
  phone: '19120092209',
  wechat: 'julian_9524',
  location: '广州 / 广东',
  status: 'OPEN FOR 2026',
  intro:
    '热爱设计，也喜欢持续学习、接触新鲜事物，正在积极探索 AIGC 的应用。从平面设计起步，负责过跨境设计团队的执行管理，熟悉从需求对接、创意、执行、制作到交付落地的完整流程。有带教与跨部门协同经验，擅长搭建设计 SOP 与验收标准；目前也在探索 AI 与产品的结合。曾服务小米、得物、盒马等品牌，参与广州公交、深圳中院等 VIS 项目，并拥有美妆、香氛类项目包装经验。',
  statement: ['以系统化的视觉，', '构建品牌的长期资产。'],
}

export const brands = [
  { name: '得物', src: asset('assets/img/brand-dewu.png') },
  { name: '小米', src: asset('assets/img/brand-xiaomi.png') },
  { name: '盒马', src: asset('assets/img/brand-hema.png') },
  { name: '饿了么', src: asset('assets/img/brand-eleme.png') },
]

export const navItems = [
  { id: 'home', label: '首页', to: '/', index: '01' },
  { id: 'about', label: '关于', to: '/about', index: '02' },
  { id: 'work', label: '作品', to: '/work', index: '03' },
  { id: 'contact', label: '联系', to: '/#contact', index: '04' },
]

export const stats = [
  { value: '7', unit: '+', label: '年设计与管理经验', en: 'YEARS OF EXPERIENCE' },
  { value: '多品类', unit: '', label: '年均产品视觉产出', en: 'PRODUCT CAMPAIGNS / YEAR' },
  { value: '1.10', unit: '亿', label: '品牌年 GMV', en: 'ANNUAL GMV' },
  { value: '6', unit: '+', label: '产品品类视觉覆盖', en: 'PRODUCT CATEGORIES' },
]

export const strengths = [
  {
    index: '01',
    title: '全链路视觉掌控',
    en: 'FULL-CHAIN VISUAL',
    desc: '从品牌策略、VIS 系统到包装、电商与线下物料，一体化输出。让创意在每一个落地环节都不失真。',
    metric: '策略 → 系统 → 落地',
    type: 'flow',
  },
  {
    index: '02',
    title: '品牌 × 平台双精通',
    en: 'BRAND × PLATFORM',
    desc: '懂 VIS 的长期主义，也懂日本 Amazon / 雅虎 / 乐天的平台规则与用户转化逻辑。',
    metric: '3 大跨境平台',
    type: 'platform',
  },
  {
    index: '03',
    title: '执行 + 管理双胜任',
    en: 'MAKE & LEAD',
    desc: '能独立完成全案，也能定标准、排期、带团队、控交付。在品质与效率之间找到平衡。',
    metric: 'SOP / 排期 / 验收',
    type: 'chart',
  },
  {
    index: '04',
    title: 'AI 设计工作流',
    en: 'AIGC WORKFLOW',
    desc: '把 AIGC 接入日常设计流程，减少重复劳动、提升产出效率，同时严控版权与合规风险。',
    metric: '效率 × 合规',
    type: 'wave',
  },
]

export const tools = ['Photoshop', 'Illustrator', 'C4D', 'Lovart', 'AIGC']
