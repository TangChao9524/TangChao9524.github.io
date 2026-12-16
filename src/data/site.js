import { asset } from '../lib/asset'

export const profile = {
  name: '郑俊潮',
  latin: 'TANG CHAO',
  social: 'Tang唐潮',
  title: '视觉设计主管',
  roles: ['视觉设计师', '品牌设计师', 'AI 设计师', '视觉设计主管'],
  email: 'tangchao9524@outlook.com',
  phone: '19120092209',
  wechat: 'julian_9524',
  location: '广州 / 广东',
  status: 'OPEN FOR 2026',
  intro:
    '7 年跨境电商与品牌视觉经验。服务过小米、得物、盒马、饿了么等品牌，也参与广州公交集团等政企 VIS 项目。擅长把品牌策略、平台规范与视觉执行收进同一套系统。',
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
  { value: '50', unit: '+', label: '年均产品视觉产出', en: 'PRODUCT CAMPAIGNS / YEAR' },
  { value: '21.53', unit: '亿', label: '品牌年 GMV（日元）', en: 'ANNUAL GMV / JPY' },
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
