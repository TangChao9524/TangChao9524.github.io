import { Link } from 'react-router-dom'
import { getCategory } from '../data/projects'
import { ArrowUpRight } from './Icons'

export default function ProjectCard({ project, wide = false }) {
  const category = getCategory(project.category)

  return (
    <Link
      to={`/work/${category.slug}/${project.slug}`}
      className={`project-card${wide ? ' project-card--wide' : ''}`}
      data-reveal
    >
      <div
        className="project-card__media"
        style={{ aspectRatio: project.coverAspect || '16 / 10' }}
      >
        <img
          src={project.cardCover || project.cover}
          alt={`${project.title} ${project.cn}`}
          loading="lazy"
          style={{ objectPosition: project.coverPosition }}
        />
        <span className="project-card__shade" aria-hidden="true" />
        <span className="project-card__top">
          <span>
            ({category.index}.{project.index})
          </span>
        </span>
        <span className="project-card__round" aria-hidden="true">
          <ArrowUpRight size={19} />
        </span>
      </div>

      <div className="project-card__body">
        <div className="project-card__head">
          <h3>{project.title}</h3>
          <p>{project.cn}</p>
        </div>
        {wide && <p className="project-card__summary">{project.summary}</p>}
        <div className="project-card__meta">
          <span>{category.name}</span>
          <span>{project.client}</span>
          <span>{project.scope.slice(0, 2).join(' / ')}</span>
        </div>
        {wide && (
          <span className="project-card__cta">
            查看项目
            <ArrowUpRight size={14} />
          </span>
        )}
      </div>
    </Link>
  )
}
