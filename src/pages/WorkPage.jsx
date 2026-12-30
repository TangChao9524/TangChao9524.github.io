import PageHeader from '../components/PageHeader'
import PageSwitch from '../components/PageSwitch'
import CategoryBlock from '../components/CategoryBlock'
import CategoryFolders from '../components/CategoryFolders'
import SiteFooter from '../components/SiteFooter'
import { categories, projects } from '../data/projects'
import usePageTitle from '../lib/usePageTitle'

export default function WorkPage() {
  usePageTitle('作品总览')

  return (
    <>
      <PageHeader
        index="03"
        eyebrow="WORK / 作品"
        meta={`项目档案 / ${String(projects.length).padStart(2, '0')} PROJECTS`}
        title="SELECTED WORK"
        en="作品 / WORK"
        intro="四个设计方向，多组作品。从产品视觉到品牌识别，每一组都以“品质 × 场景细分 × 产品质感 × 质价比”的品牌表达方向为起点，以精品标准推进至细节。"
      >
        <CategoryFolders />
      </PageHeader>

      <div className="container work-index">
        {categories.map((category) => (
          <CategoryBlock key={category.slug} category={category} />
        ))}
      </div>

      <PageSwitch
        left={{ to: '/about', label: '关于' }}
        right={{ to: '/', label: '回到首页' }}
        meta={`${projects.length} PROJECTS / 04 DISCIPLINES`}
      />

      <SiteFooter />
    </>
  )
}
