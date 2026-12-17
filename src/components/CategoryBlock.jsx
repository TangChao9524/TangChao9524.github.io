import { Link } from 'react-router-dom'
import { getProjectByCategory } from '../data/projects'
import ProjectCard from './ProjectCard'
import { ArrowUpRight } from './Icons'
import GlowPanel from './GlowPanel'
import WarpTitle from './WarpTitle'

export default function CategoryBlock({ category, hideHead = false, featuredOnly = false }) {
  const list = getProjectByCategory(category.slug, { featuredOnly })
  const single = list.length === 1
  const columnsClass =
    !single && category.columns ? ` project-grid--cols-${category.columns}` : ''

  return (
    <GlowPanel className={`category-block-frame${single ? ' is-single' : ''}`}>
      <section className={`category-block${single ? ' is-single' : ''}`} id={category.slug}>
      {!hideHead && (
        <header className="category-block__head" data-reveal>
          <div className="category-block__meta">
            <span>
              ({category.index}) / 04
            </span>
            <span>{category.en}</span>
            <span className="category-block__rule" aria-hidden="true" />
            <span>{list.length} {list.length === 1 ? 'PROJECT' : 'PROJECTS'}</span>
          </div>
          <div className="category-block__title">
            <h2 className="warp-title-host" aria-label={category.name}>
              <WarpTitle text={category.name} />
            </h2>
            <p>{category.tagline}</p>
          </div>
          <div className="category-block__foot">
            <p>{category.desc}</p>
            <Link className="about-cta category-block__enter" to={`/work/${category.slug}`}>
              进入分类
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </header>
      )}

      <div className={`project-grid${single ? ' project-grid--single' : ''}${columnsClass}`}>
        {list.map((project) => (
          <ProjectCard key={project.slug} project={project} wide={single} />
        ))}
      </div>
      </section>
    </GlowPanel>
  )
}
