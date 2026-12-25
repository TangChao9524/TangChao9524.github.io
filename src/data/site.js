import { asset } from '../lib/asset'

export const profile = {
  name: '郑俊潮',
  latin: 'TANG CHAO',
  social: 'Tang唐潮',
  title: '视觉设计主管',
  roles: ['视觉设计主管', '品牌设计师', 'AI 设计师'],
  email: 'tangchao9524@outlook.com',
  phone: '19120092209',
  wechat: 'julian_9524',
  location: '广州 / 广东',
  status: 'OPEN FOR 2026',
  intro:
    '8 年消费品品牌与产品视觉经验，长期负责日本跨境电商项目的品牌定位、产品定义、CMF 策略、品牌视觉识别与内容传播。覆盖家居照明、家具、户外出行、日用等品类，擅长从市场判断、用户场景和产品价值出发，推动通用品转向有识别度、有购买理由的品牌化产品；能打通品牌策略、视觉表达、内容与商业承接。有 4 人设计小组的排期、验收和新人带教经验，也会用 C4D 与 AIGC 辅助视觉探索。',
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
  { value: '8', unit: '+', label: '年品牌与产品视觉经验', en: 'YEARS OF EXPERIENCE' },
  { value: '43.7', unit: '%', label: '五年销售额复合增长', en: '5-YEAR SALES CAGR' },
  { value: '20.82', unit: '亿日元', label: '2025年日本平台销售额', en: 'FY2025 SALES · JPY' },
  { value: '217,842', unit: '单', label: '2025年度订单量', en: 'FY2025 ORDERS' },
]

export const strengths = [
  {
    index: '01',
    title: '品牌策略与定位',
    en: 'BRAND STRATEGY & POSITIONING',
    desc: '从市场判断、竞品分析和用户场景出发，明确品牌的定位与升级方向，把品牌定位转化为产品、视觉、内容与传播的统一判断标准。',
    metric: '市场 → 定位 → 升级',
    type: 'flow',
  },
  {
    index: '02',
    title: '品牌识别与视觉体系',
    en: 'BRAND IDENTITY & VISUAL SYSTEM',
    desc: '搭建品牌视觉识别系统，统一品牌色、影像风格、版式与内容语言；建立可复用的品牌资产，让表达在包装、电商、社媒与传播物料中保持一致。',
    metric: '视觉识别 / 品牌资产',
    type: 'platform',
  },
  {
    index: '03',
    title: '产品与 CMF 管理',
    en: 'PRODUCT & CMF MANAGEMENT',
    desc: '参与选品与产品定义，制定 CMF 策略，统一色彩、材质、工艺等产品感知；在成本与量产约束下，把产品卖点转译为可感知的品牌价值。',
    metric: '产品定义 / CMF 策略',
    type: 'chart',
  },
  {
    index: '04',
    title: '内容与项目协同',
    en: 'CONTENT & PROJECT COLLABORATION',
    desc: '建立“场景 + 情绪 + 使用状态”的内容表达模型，协同 4 人项目团队与外部供应商，推进品牌策略、产品定义、CMF、拍摄、内容与电商承接落地。',
    metric: '内容转化 / 项目管理',
    type: 'wave',
  },
]

export const tools = ['Photoshop', 'Illustrator', 'C4D', 'Lovart', 'AIGC']
