import { Link, Navigate, useParams } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'
import SiteFooter from '../components/SiteFooter'
import GlowPanel from '../components/GlowPanel'
import WarpTitle from '../components/WarpTitle'
import { ArrowUpRight } from '../components/Icons'
import { getCategory, getNextProject, getProject } from '../data/projects'
import { getProjectType } from '../data/projectMeta'
import usePageTitle from '../lib/usePageTitle'

function StoryText({ block }) {
  return (
    <section className="story-text" data-reveal>
      <span className="story-text__index">{block.index}</span>
      <div className="story-text__body">
        <h2>{block.title}</h2>
        {block.body.map((paragraph) => (
          <p key={paragraph.slice(0, 18)}>{paragraph}</p>
        ))}
      </div>
    </section>
  )
}

function StoryImage({ block }) {
  return (
    <figure className="story-image" data-reveal>
      <img src={block.src} alt={block.caption} loading="lazy" />
      <figcaption>
        <span aria-hidden="true">FIG.</span>
        {block.caption}
      </figcaption>
    </figure>
  )
}

function StoryDuo({ block }) {
  return (
    <div className="story-duo" data-reveal>
      {block.images.map((image) => (
        <figure key={image.src}>
          <img src={image.src} alt={image.caption} loading="lazy" />
          <figcaption>{image.caption}</figcaption>
        </figure>
      ))}
    </div>
  )
}

function StoryGallery({ block }) {
  return (
    <div
      className={`story-gallery${block.layout ? ` story-gallery--${block.layout}` : ''}${block.natural ? ' story-gallery--natural' : ''}`}
      data-reveal
    >
      {block.images.map((image, index) => (
        <figure key={`${image.src}-${index}`}>
          <img
            src={image.src}
            alt={image.alt || image.caption || ''}
            loading="lazy"
            width={image.width}
            height={image.height}
          />
        </figure>
      ))}
    </div>
  )
}

function StoryMosaic({ block }) {
  return (
    <div className={`story-mosaic story-mosaic--${block.layout || 'feature'}`} data-reveal>
      <div className="story-mosaic__grid">
        {block.images.map((image, index) => (
          <figure key={`${image.src}-${index}`}>
            <img
              src={image.src}
              alt={image.alt || image.caption || ''}
              loading="lazy"
              decoding="async"
            />
          </figure>
        ))}
      </div>
    </div>
  )
}

function StoryFull({ block }) {
  return (
    <figure className="story-full" data-reveal>
      <img src={block.src} alt={block.alt || block.caption || ''} loading="lazy" decoding="async" />
      {block.caption && (
        <figcaption>
          <span aria-hidden="true">FIG.</span>
          {block.caption}
        </figcaption>
      )}
    </figure>
  )
}

export default function ProjectPage() {
  const { category: categorySlug, slug } = useParams()
  const project = getProject(slug)
  const category = getCategory(categorySlug)
  const valid = project && category && project.category === category.slug
  const next = project ? getNextProject(project.slug) : null

  usePageTitle(valid ? `${project.title} ${project.cn}` : '作品总览')

  if (!valid) return <Navigate to="/work" replace />

  const projectType = getProjectType(project.slug)
  const projectFacts = [
    { label: 'TYPE', value: projectType },
    ...project.facts.filter((fact) => fact.label !== 'YEAR'),
  ]

  return (
    <article className="project-page">
      <header className="project-head project-head--chrome">
        <div className="container">
          <Breadcrumb category={category} project={project} />

          <div className="project-head__chrome">
            <p className="chrome-eyebrow">
              <span>{category.index}</span>
              PROJECT / 项目
            </p>

            <h1 className="chrome-title project-head__title warp-title-host" aria-label={project.title}>
              <WarpTitle text={project.title} eager />
            </h1>
            <p className="project-head__cn">{project.cn}</p>
            <p className="project-head__metaline">
              {category.name} <i>/</i> {project.client}
            </p>
            <p className="project-head__summary">{project.summary}</p>

            <dl className="project-facts project-facts--chrome">
              {projectFacts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </header>

      <div className="container">
        <figure className="project-cover" data-reveal>
          <img
            src={project.cover}
            alt={`${project.title} ${project.cn}`}
            decoding="async"
            fetchPriority="high"
            style={{ objectPosition: project.coverPosition, aspectRatio: project.coverAspect }}
          />
          <figcaption>
            <span>{project.en}</span>
          </figcaption>
        </figure>
      </div>

      <div className="container project-body">
        <nav className="project-jump" aria-label="项目快速导航">
          <span className="project-jump__label">QUICK JUMP / 快速阅读</span>
          <a href="#overview">30 秒速览</a>
          <a href="#story">过程</a>
          <a href="#results">结果</a>
          <a href="#next">下一组</a>
        </nav>

        <GlowPanel className="project-body__frame">
        <section className="project-brief" id="overview" data-reveal>
          <div className="project-brief__lead-wrap">
            <span className="project-brief__badge">30-SEC READ / 30 秒速览</span>
            <div className="project-brief__lead">
              {(project.introLines || [project.intro]).map((line, index) => (
                <p key={`${index}-${line}`}>{line}</p>
              ))}
            </div>
          </div>
          <div className="project-brief__cols">
            <div>
              <span>CHALLENGE / 挑战</span>
              <p>{project.challenge}</p>
            </div>
            <div>
              <span>APPROACH / 方法</span>
              <p>{project.approach}</p>
            </div>
            <div className="project-brief__result">
              <span>RESULT / 结果</span>
              <ul className="project-brief__result-list">
                {project.results.map((result, index) => (
                  <li key={`${result.value}-${result.label}-${index}`}>
                    <strong>{result.value}</strong>
                    <span>{result.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <div className="project-story" id="story">
          {project.story.map((block, index) => {
            if (block.type === 'text') return <StoryText block={block} key={`text-${index}`} />
            if (block.type === 'duo') return <StoryDuo block={block} key={`duo-${index}`} />
            if (block.type === 'gallery') return <StoryGallery block={block} key={`gallery-${index}`} />
            if (block.type === 'mosaic') return <StoryMosaic block={block} key={`mosaic-${index}`} />
            if (block.type === 'full') return <StoryFull block={block} key={`full-${index}`} />
            return <StoryImage block={block} key={`image-${index}`} />
          })}
        </div>

        <section className="project-results" id="results" data-reveal>
          <div className="project-results__head">
            <span className="eyebrow">RESULTS / 项目结果</span>
          </div>
          <div className="project-results__grid">
            {project.results.map((result, index) => (
              <div className="project-result" key={`${result.value}-${result.label}-${index}`}>
                <strong>{result.value}</strong>
                <span>{result.label}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="project-contact-note" data-reveal>
          <span className="project-contact-note__mark" aria-hidden="true">※</span>
          <p>更多类型作品与完整案例，欢迎联系获取。</p>
          <Link className="project-contact-note__link" to="/#contact">
            联系我
            <ArrowUpRight size={13} />
          </Link>
        </div>

        <nav className="project-nav" aria-label="项目导航">
          <Link className="link-arrow" to={`/work/${category.slug}`}>
            返回 {category.name}
          </Link>
          <span>继续浏览 / KEEP EXPLORING</span>
        </nav>

        <Link className="next-project" id="next" to={`/work/${next.category}/${next.slug}`} data-reveal>
          <div className="next-project__copy">
            <span className="eyebrow">NEXT PROJECT / 下一组</span>
            <h2>{next.title}</h2>
            <p>{next.cn}</p>
          </div>
          <div className="next-project__media">
            <img
              src={next.cardCover || next.cover}
              alt={`${next.title} ${next.cn}`}
              loading="lazy"
              style={{
                objectPosition: next.coverPosition || 'center 50%',
                aspectRatio: next.coverAspect || '16 / 10',
              }}
            />
          </div>
          <span className="next-project__round" aria-hidden="true">
            <ArrowUpRight size={24} />
          </span>
        </Link>
        </GlowPanel>
      </div>

      <SiteFooter />
    </article>
  )
}
