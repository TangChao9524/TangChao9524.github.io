import { Link, Navigate, useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import CategoryBlock from '../components/CategoryBlock'
import CategoryFolders from '../components/CategoryFolders'
import SiteFooter from '../components/SiteFooter'
import { categories, getCategory, getProjectByCategory } from '../data/projects'
import usePageTitle from '../lib/usePageTitle'

export default function CategoryPage() {
  const { category: slug } = useParams()
  const category = getCategory(slug)
  const list = category ? getProjectByCategory(category.slug) : []
  const currentIndex = category ? categories.findIndex((item) => item.slug === category.slug) : -1
  const nextCategory = category ? categories[(currentIndex + 1) % categories.length] : null

  usePageTitle(category ? `${category.name} / ${category.en}` : '作品总览')

  if (!category) return <Navigate to="/work" replace />

  return (
    <>
      <PageHeader
        index={category.index}
        eyebrow="CATEGORY / 作品分类"
        meta={`${list.length} ${list.length === 1 ? 'PROJECT' : 'PROJECTS'}`}
        title={category.name}
        en={category.en}
        intro={category.intro}
      >
        <CategoryFolders active={category.slug} />
      </PageHeader>

      <div className="container category-page">
        <CategoryBlock category={category} hideHead />
      </div>

      <div className="container category-next">
        <span className="eyebrow">NEXT CATEGORY / 下一个分类</span>
        <Link to={`/work/${nextCategory.slug}`}>
          <div>
            <span>
              ({nextCategory.index}) {nextCategory.en}
            </span>
            <h3>{nextCategory.name}</h3>
          </div>
          <span className="category-next__arrow">↗</span>
        </Link>
      </div>

      <SiteFooter />
    </>
  )
}
