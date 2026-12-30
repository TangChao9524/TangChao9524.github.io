import { Link } from 'react-router-dom'
import { categories, featuredProjects } from '../data/projects'
import { ArrowRight, ArrowUpRight } from './Icons'
import GlowPanel from './GlowPanel'
import WarpTitle from './WarpTitle'

function categoryProjects(slug) {
  return featuredProjects.filter((project) => project.category === slug)
}

export default function WorkCategories() {
  return (
    <section className="section work" id="work">
      <div className="container">
        <div className="chrome-head work__head" data-reveal>
          <p className="chrome-eyebrow">
            <span>03</span>
            SELECTED WORK / 精选项目
          </p>
          <h2 className="chrome-title work__title warp-title-host" aria-label="SELECTED WORK">
            <WarpTitle text="SELECTED WORK" />
          </h2>
          <p className="work__intro">
            四类视觉，多种解题方式。从产品转化、包装表达到品牌识别。
          </p>
        </div>

        <div className="category-grid">
          {categories.map((category, index) => {
            const list = categoryProjects(category.slug)
            return (
              <GlowPanel className="category-card-frame" key={category.slug}>
                <Link
                  className="category-card"
                  to={`/work/${category.slug}`}
                  data-reveal
                  style={{ '--delay': `${index * 70}ms` }}
                >
                  <div className="category-card__media">
                    <img
                      src={category.cover}
                      alt={`${category.name} 项目封面`}
                      loading="lazy"
                      style={{ objectPosition: category.coverPosition }}
                    />
                    <span className="category-card__shade" aria-hidden="true" />
                    <span className="category-card__top">
                      <span>({category.index})</span>
                      <span>
                        {list.length} {list.length === 1 ? 'PROJECT' : 'PROJECTS'}
                      </span>
                    </span>
                    <span className="category-card__round" aria-hidden="true">
                      <ArrowUpRight size={20} />
                    </span>
                  </div>

                  <div className="category-card__body">
                    <div className="category-card__heading">
                      <h3>{category.name}</h3>
                      <span>{category.en}</span>
                    </div>
                    <p className="category-card__desc">{category.desc}</p>
                    <div className="category-card__foot">
                      <ul>
                        {list.map((project) => (
                          <li key={project.slug}>{project.title}</li>
                        ))}
                      </ul>
                      <span className="category-card__link">
                        VIEW
                        <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              </GlowPanel>
            )
          })}
        </div>

        <div className="work__foot" data-reveal>
          <span>{featuredProjects.length} PROJECTS / 4 DISCIPLINES / RECENT WORK</span>
          <Link className="about-cta work__all-link" to="/work">
            查看全部作品
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
