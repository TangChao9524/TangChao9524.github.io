import { asset } from '../lib/asset'

export const profile = {
  name: '郑俊潮',
  latin: 'TANG CHAO',
  social: 'Tang唐潮',
  title: '视觉设计主管',
  roles: ['视觉设计主管', '资深视觉设计师', '产品视觉 × 产品品牌化 × 内容转化'],
  email: 'tangchao9524@outlook.com',
  phone: '19120092209',
  wechat: 'julian_9524',
  location: '广州 / 广东',
  status: 'OPEN FOR 2026',
  intro: [
    '多年消费品品牌与产品视觉经验，长期负责跨境电商项目的品牌定位、产品定义、CMF 策略、品牌视觉识别与内容传播。',
    '覆盖家居照明、家具、户外出行、日用等品类，擅长从市场判断、用户场景和产品价值出发，推动通用品转向有识别度、有购买理由的品牌化产品；能打通品牌策略、视觉表达、内容与商业承接。',
    '有设计小组的管理和新人带教经验， C4D 与 AIGC 辅助视觉探索。',
  ],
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
  { prefix: '约', value: '33', unit: '%', label: '六年销售额复合增长', en: '6-YEAR SALES CAGR' },
  { prefix: '超', value: '亿', unit: '元', label: '日本平台销售额（2025）', en: 'FY2025 SALES · CNY' },
  { prefix: '约', value: '21', unit: '万单', label: '订单量（2025年）', en: 'FY2025 ORDERS' },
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
    desc: '搭建品牌视觉识别系统，统一品牌色、影像风格、版式与内容语言；沉淀可持续积累的品牌资产，让包装、电商、社媒与传播物料保持一致的精品表达。',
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
    desc: '建立“场景 + 情绪 + 使用状态”的内容表达模型，协同项目团队与外部供应商，推进品牌策略、产品定义、CMF、拍摄、内容与电商承接落地。',
    metric: '内容转化 / 项目团队管理',
    type: 'wave',
  },
]

export const tools = ['Photoshop', 'Illustrator', 'C4D', 'Lovart', 'AIGC']
