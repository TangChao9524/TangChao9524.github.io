import { lazy, Suspense, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { brands, profile, stats } from '../data/site'
import { getCategory, featuredProjects } from '../data/projects'
import { ArrowDown, ArrowUpRight } from './Icons'
import WarpTitle from './WarpTitle'

const Prism = lazy(() => import('./Prism'))
const FlexCarousel = lazy(() => import('./FlexCarousel'))

const carouselProjects = [...featuredProjects]
const newbikeIndex = carouselProjects.findIndex((project) => project.slug === 'newbike')
const guangzhouBusIndex = carouselProjects.findIndex((project) => project.slug === 'guangzhou-bus')
if (newbikeIndex !== -1 && guangzhouBusIndex !== -1) {
  carouselProjects[newbikeIndex] = featuredProjects[guangzhouBusIndex]
  carouselProjects[guangzhouBusIndex] = featuredProjects[newbikeIndex]
}

function Sparkle({ className }) {
  return (
    <svg className={`hero__sparkle ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 0c0 7.3 4.7 12 12 12-7.3 0-12 4.7-12 12C12 16.7 7.3 12 0 12 7.3 12 12 7.3 12 0Z"
        fill="currentColor"
      />
    </svg>
  )
}

export default function Hero() {
  const [carouselReady, setCarouselReady] = useState(false)
  const [prismReady, setPrismReady] = useState(false)
  const navigate = useNavigate()
  const carouselItems = carouselProjects.map((project) => {
    const category = getCategory(project.category)
    return {
      src: project.heroCover || project.cardCover || project.cover,
      alt: project.title + ' ' + project.cn,
      title: project.title,
      subtitle: category.name + ' / ' + project.cn,
      href: '/work/' + category.slug + '/' + project.slug,
    }
  })

  useEffect(() => {
    let idleId
    let timeoutId
    let prismTimer

    // Start the image strip after the critical title paint.
    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(() => setCarouselReady(true), { timeout: 250 })
    } else {
      timeoutId = window.setTimeout(() => setCarouselReady(true), 80)
    }

    // The 100-step Prism shader is expensive to compile; let the LCP paint first.
    prismTimer = window.setTimeout(() => setPrismReady(true), 1800)

    return () => {
      if (idleId) window.cancelIdleCallback?.(idleId)
      if (timeoutId) window.clearTimeout(timeoutId)
      if (prismTimer) window.clearTimeout(prismTimer)
    }
  }, [])

  return (
    <section className="hero hero--landing" id="home">
      <div className="hero__media" aria-hidden="true">
        <div className="hero__veil" />
        <div className="hero__grid" />
        <div className="hero__glow hero__glow--lime" />
        <div className="hero__glow hero__glow--violet" />
        <div className="hero__stars" />
        <div className="hero__horizon" />
      </div>

      <div className="hero__prism" aria-hidden="true">
        {prismReady && (
          <Suspense fallback={null}>
            <Prism
              animationType="rotate"
              timeScale={0.22}
              height={3.2}
              baseWidth={5.2}
              scale={2.45}
              offset={{ x: 110, y: 10 }}
              glow={0.62}
              colorFrequency={1.15}
              saturation={1.35}
              noise={0.02}
              interactive
              hoverStrength={1.4}
              inertia={0.06}
              intro
              resolution={0.34}
              dpr={1.25}
              className="hero__prism-inner"
            />
          </Suspense>
        )}
      </div>
      <div className="hero__prism-shade" aria-hidden="true" />

      <Sparkle className="hero__sparkle--one" />
      <Sparkle className="hero__sparkle--two" />
      <Sparkle className="hero__sparkle--three" />
      <Sparkle className="hero__sparkle--four" />

      <div className="hero__inner container">
        <div className="hero__intro">
          <div className="hero__copy">
            <div className="hero__identity">
              <span className="hero__identity-name" aria-label="郑俊潮">
                <WarpTitle text="郑俊潮" eager lineHeight={0.84} style={{ height: '1.1em' }} />
              </span>
              <span className="hero__identity-roles">
                视觉设计主管 / 产品视觉 × 产品品牌化 × 内容转化
              </span>
            </div>

            <h1 className="hero__display">
              <span className="hero__display-line hero__display-line--warp" aria-label="MAKE BRANDS">
                <WarpTitle text="MAKE BRANDS" eager lineHeight={0.84} style={{ height: '1.1em' }} />
              </span>
              <span className="hero__display-line">
                <span className="hero__highlight">VISIBLE</span>
                <span className="hero__period">.</span>
              </span>
            </h1>

            <div className="hero__stats">
              {stats.slice(0, 3).map((stat) => (
                <div className="hero__stat" key={stat.label}>
                  <strong>
                    {stat.prefix && <em className="stat-prefix">{stat.prefix}</em>}
                    {stat.value}
                    <em>{stat.unit}</em>
                  </strong>
                  <span>{stat.label}</span>
                  <small>{stat.en}</small>
                </div>
              ))}
            </div>
          </div>

          <aside className="hero__intro-aside">
            <div className="hero__aside-top">
              <span className="eyebrow">SELECTED CLIENTS / 合作品牌</span>
              <span className="hero__status">
                <i aria-hidden="true" />
                OPEN FOR 2026
              </span>
            </div>

            <div className="hero__avatars">
              {brands.map((brand) => (
                <span className="hero__avatar" key={brand.name} title={brand.name}>
                  <img src={brand.src} alt={brand.name} />
                </span>
              ))}
              <span
                className="hero__avatar hero__avatar--more"
                title={`${featuredProjects.length} 个精选项目`}
              >
                +{featuredProjects.length}
              </span>
            </div>

            <p className="hero__aside-lead">
              {profile.statement[0]}
              <br />
              {profile.statement[1]}
            </p>
            <p className="hero__aside-text">
              {profile.intro.map((line, index) => (
                <span key={`${index}-${line}`}>{line}</span>
              ))}
            </p>

            <div className="hero__actions">
              <Link className="hero__button" to="/#work">
                查看精选项目
                <ArrowDown size={15} />
              </Link>
              <Link className="hero__text-link" to="/about">
                了解更多
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </aside>
        </div>

        <div className="hero__badge" aria-hidden="true">
          <svg className="hero__badge-ring" viewBox="0 0 140 140">
            <defs>
              <path
                id="hero-badge-path"
                d="M70,70 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0"
                fill="none"
              />
            </defs>
            <text>
              <textPath href="#hero-badge-path" startOffset="0">
                VISUAL DESIGN · BRAND SYSTEMS · AIGC · RECENT WORK ·
              </textPath>
            </text>
          </svg>
          <span className="hero__badge-center">✦</span>
        </div>

        <div className="hero__carousel">
          {carouselReady && (
            <Suspense fallback={null}>
              <FlexCarousel
                items={carouselItems}
                preset="liquid"
                intro="rise"
                cardHeight={0.63}
                gap={30}
                squeeze={0}
                focusOnClick
                captions
                radius={28}
                lensWidth={1.06}
                lensHeight={0.99}
                tilt={-180}
                roundness={0.72}
                bend={0.29}
                reach={0.23}
                dispersion={2}
                liquid={0.27}
                autoplay
                interval={2}
                captureWheel={false}
                onFocusSelect={(index, item) => item?.href && navigate(item.href)}
                className="hero__flex-carousel"
              />
            </Suspense>
          )}
        </div>
      </div>
    </section>
  )
}
