import projectData from './projects-data.json'
import { asset } from '../lib/asset'

const img = (name) => asset(`assets/img/${name}.webp`)

const hydrateImage = (image) => ({ ...image, src: asset(image.src) })
const hydrateStory = (block) =>
  block.images ? { ...block, images: block.images.map(hydrateImage) } : block

export const projects = projectData.map((project) => ({
  ...project,
  cover: asset(project.cover),
  cardCover: project.cardCover ? asset(project.cardCover) : null,
  heroCover: project.heroCover ? asset(project.heroCover) : null,
  story: project.story.map(hydrateStory),
}))

export const categories = [
  {
    slug: 'ecommerce',
    index: '01',
    name: '产品视觉',
    en: 'PRODUCT VISUAL',
    tagline: '从产品到转化',
    cover: img('cat-ecommerce-2-720'),
    coverPosition: 'center 55%',
    desc: '从选品判断、产品卖点、平台规范与用户决策路径出发，推进品牌策略、产品定义、CMF、拍摄、内容与电商产品视觉。',
    intro:
      '从市场判断、用户场景和产品价值出发，建立品牌体系、产品感知和内容表达路径。让用户在最短时间内读懂产品、相信产品，并完成点击与转化。',
    projects: ['car-fridge', 'e-bike', 'pet-supplies', 'furniture', 'kids-growth', 'home-lighting'],
  },
  {
    slug: 'packaging',
    index: '02',
    name: '包装视觉',
    en: 'PACKAGING VISUAL',
    tagline: '让包装成为媒介',
    cover: img('cat-packaging-2-720'),
    coverPosition: 'center 40%',
    desc: '以品牌 brief 为起点，从选品判断、CMF 策略、盒型结构、材质工艺到印刷落地逐一推敲，让精品礼盒传达品牌定位，也在开箱时被记住。',
    intro:
      '将品牌定位转化为精品礼盒，传达品牌理念。还要解决运输、陈列与成本，在打开之前就完成一次品牌表达。',
    projects: [
      'dewu-mooncake',
      'xiaomi-gift',
      'hema-newyear',
      'dewu-summer',
      'ninebot-goddess',
      'moonton-10th',
      'hema-aged',
      'dewu-breeze',
    ],
  },
  {
    slug: 'branding',
    index: '03',
    name: '品牌IP',
    en: 'BRAND & IP',
    tagline: '从识别到体验',
    cover: img('cat-branding-2-720'),
    coverPosition: 'center 50%',
    desc: '从品牌定位、标志、色彩到角色 IP 与应用触点，建立统一、可持续积累的品牌视觉。',
    intro:
      '品牌不是一张标志，而是一套能被持续识别、持续积累的视觉语言。',
    columns: 2,
    projects: [
      'zigong-ip',
      'funny-art',
      'newbike',
      'uruee-beauty',
      'anlovie-parfums',
      'anlovie-nature',
      'bloomix',
    ],
  },
  {
    slug: 'vis',
    index: '04',
    name: '识别系统',
    en: 'VISUAL IDENTITY SYSTEM',
    tagline: '让组织拥有一致形象',
    cover: img('cat-vis-2-720'),
    coverPosition: 'center 40%',
    desc: '面向政企与大型组织，构建基础系统、应用系统与导视规范，让组织在每一次出现中保持一致形象。',
    intro:
      'VIS 的价值在于统一：让每一次出现，都像来自同一个组织。',
    projects: ['guangzhou-bus', 'shenzhen-court', 'uruee-vis'],
  },
]

export const featuredProjects = projects.filter((project) => project.featured)

export const getCategory = (slug) => categories.find((category) => category.slug === slug)

export const getProject = (slug) => projects.find((project) => project.slug === slug)

export const getProjectByCategory = (categorySlug, { featuredOnly = false } = {}) =>
  projects.filter(
    (project) =>
      project.category === categorySlug && (!featuredOnly || project.featured),
  )

const projectOrder = categories.flatMap((category) => category.projects)

export const getNextProject = (slug) => {
  const index = projectOrder.indexOf(slug)
  if (index < 0) return null
  return getProject(projectOrder[(index + 1) % projectOrder.length])
}

export const getCategoryProjectCount = (categorySlug) =>
  projects.filter((project) => project.category === categorySlug).length
