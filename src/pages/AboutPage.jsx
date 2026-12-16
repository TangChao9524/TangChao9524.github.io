import { Link } from 'react-router-dom'
import SiteFooter from '../components/SiteFooter'
import PageSwitch from '../components/PageSwitch'
import GlowPanel from '../components/GlowPanel'
import WarpTitle from '../components/WarpTitle'
import { ChromeMoon, SparkBox } from '../components/AboutOrnaments'
import { ArrowUpRight } from '../components/Icons'
import { profile, stats, strengths, tools } from '../data/site'
import usePageTitle from '../lib/usePageTitle'

function AboutOrnament({ type }) {
  return (
    <div className={`about-ornament about-ornament--${type}`} aria-hidden="true">
      {type === 'moon' ? <ChromeMoon /> : <SparkBox />}
    </div>
  )
}

export default function AboutPage() {
  usePageTitle('关于我 / ABOUT ME')

  return (
    <>
      <section className="about-page">
        <div className="about-hero">
          <div className="about-hero__ambient" aria-hidden="true" />
          <AboutOrnament type="moon" />
          <AboutOrnament type="box" />

          <div className="container about-hero__inner">
            <p className="about-hero__meta" data-reveal>
              <span>02</span>
              PROFILE / 个人资料
            </p>

            <h1 className="about-hero__title warp-title-host" data-reveal aria-label="ABOUT ME">
              <WarpTitle text="ABOUT ME" eager />
            </h1>

            <div className="about-hero__intro" data-reveal style={{ '--delay': '80ms' }}>
              <p>
                7 年跨境电商与品牌视觉经验，
                <br />
                从品牌 VIS、包装系统到电商视觉全案。
              </p>
              <p>
                服务小米、得物、盒马、饿了么等品牌，
                <br />
                也参与广州公交集团等政企项目。
              </p>
              <p className="about-hero__intro-last">
                期待与你共创下一个被看见的品牌。
              </p>
            </div>

            <div className="about-hero__actions" data-reveal style={{ '--delay': '140ms' }}>
              <Link className="about-cta" to="/#contact">
                联系我
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <p className="about-hero__note" data-reveal style={{ '--delay': '190ms' }}>
              <i aria-hidden="true" />
              {profile.location} · {profile.status}
            </p>
          </div>
        </div>

        <section className="about-section about-services">
          <div className="container">
            <GlowPanel className="about-section__frame">
            <div className="about-section__head" data-reveal>
              <span className="about-section__eyebrow">03 / CAPABILITIES</span>
              <h2 className="about-section__title warp-title-host" aria-label="SERVICES">
                <WarpTitle text="SERVICES" />
              </h2>
              <p className="about-section__note">个人能力 / 从策略、识别到落地</p>
            </div>

            <div className="about-service-list">
              {strengths.map((item, index) => (
                <article
                  className="about-service"
                  key={item.title}
                  data-reveal
                  style={{ '--delay': `${index * 70}ms` }}
                >
                  <span className="about-service__no">{item.index}</span>
                  <div className="about-service__body">
                    <span className="about-service__en">{item.en}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                  <span className="about-service__metric">{item.metric}</span>
                </article>
              ))}
            </div>
            </GlowPanel>
          </div>
        </section>

        <section className="about-section about-experience">
          <div className="container">
            <GlowPanel className="about-section__frame">
            <div className="about-section__head" data-reveal>
              <span className="about-section__eyebrow">04 / EXPERIENCE</span>
              <h2 className="about-section__title warp-title-host" aria-label="EXPERIENCE">
                <WarpTitle text="EXPERIENCE" />
              </h2>
              <p className="about-section__note">工作经历 / 可联系获取</p>
            </div>

            <div className="about-exp-list">
              <article className="about-exp about-exp--private" data-reveal>
                <span className="about-exp__period">ON REQUEST</span>
                <div className="about-exp__body">
                  <div className="about-exp__title">
                    <h3>可联系获取详细工作经历</h3>
                  </div>
                  <p>工作经历不在此页公开展示，欢迎通过微信、电话或邮件联系。</p>
                  <Link className="about-exp__contact" to="/#contact">
                    联系我
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </article>
            </div>

            <div className="about-education" data-reveal>
              <span>EDUCATION</span>
              <p>广东岭南职业技术学院 · 艺术设计专业</p>
              <span>2015 届</span>
            </div>
            </GlowPanel>
          </div>
        </section>

        <section className="about-section about-numbers">
          <div className="container">
            <GlowPanel className="about-section__frame">
            <div className="about-section__head" data-reveal>
              <span className="about-section__eyebrow">05 / BY THE NUMBERS</span>
              <h2 className="about-section__title warp-title-host" aria-label="NUMBERS">
                <WarpTitle text="NUMBERS" />
              </h2>
            </div>

            <div className="about-facts" data-reveal>
              {stats.map((stat) => (
                <div className="about-fact" key={stat.label}>
                  <strong>
                    {stat.value}
                    <em>{stat.unit}</em>
                  </strong>
                  <span>{stat.label}</span>
                  <small>{stat.en}</small>
                </div>
              ))}
            </div>

            <div className="about-tools" data-reveal>
              <span>TOOLS / 工具</span>
              <p>{tools.join(' · ')}</p>
            </div>

            <p className="about-footnote">
              <span aria-hidden="true">※</span>
              数据来自 2018—2026 年品牌跨境业务与项目复盘。
            </p>
            </GlowPanel>
          </div>
        </section>

        <PageSwitch
          left={{ to: '/', label: '首页' }}
          right={{ to: '/work', label: '作品' }}
        />
      </section>

      <SiteFooter />
    </>
  )
}
