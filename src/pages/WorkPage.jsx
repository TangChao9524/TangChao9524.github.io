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
        meta={`近两年项目 / ${String(projects.length).padStart(2, '0')} PROJECTS`}
        title="SELECTED WORK"
        en="作品 / WORK"
        intro="四个设计方向，18 组作品。从产品转化到品牌资产，每一组都从策略开始、以落地收尾。"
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
